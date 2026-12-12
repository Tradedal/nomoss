// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  isFinite as Schema_isFinite,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isLessThanOrEqualTo as Schema_isLessThanOrEqualTo,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  String as Schema_String,
  Struct as Schema_Struct,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9A-Za-z\\.\\-_]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("\\S", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9A-Za-z\\.\\-_]*$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(?=^.{3,63}$)(?!^(\\d+\\.)+\\d+$)(^(([a-z0-9]|[a-z0-9][a-z0-9\\-]*[a-z0-9])\\.)*([a-z0-9]|[a-z0-9][a-z0-9\\-]*[a-z0-9])$)$",
      "u",
    ),
  ),
);

export const DeleteReportDefinitionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      reportId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern,
      ),
    }),
);

export type DeleteReportDefinitionRequest =
  typeof DeleteReportDefinitionRequest.Type;

export const DeleteReportDefinitionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      reportId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern,
          ),
        ),
      ),
    }),
  );

export type DeleteReportDefinitionResponseContent =
  typeof DeleteReportDefinitionResponseContent.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const InternalServerException = AccessDeniedException;

export type InternalServerException = typeof InternalServerException.Type;

export const ThrottlingException = AccessDeniedException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const ValidationException = AccessDeniedException;

export type ValidationException = typeof ValidationException.Type;

export const GetReportDefinitionRequest = DeleteReportDefinitionRequest;

export type GetReportDefinitionRequest = typeof GetReportDefinitionRequest.Type;

export const ImportApplicationUsageResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      importId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern_3,
      ),
    }),
  );

export type ImportApplicationUsageResponseContent =
  typeof ImportApplicationUsageResponseContent.Type;

export const ListReportDefinitionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(102400),
            schemaPattern_4,
          ),
        ),
      ),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
    }),
);

export type ListReportDefinitionsRequest =
  typeof ListReportDefinitionsRequest.Type;

export const PutReportDefinitionResponseContent =
  DeleteReportDefinitionResponseContent;

export type PutReportDefinitionResponseContent =
  typeof PutReportDefinitionResponseContent.Type;

export const ServiceQuotaExceededException = AccessDeniedException;

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const UpdateReportDefinitionResponseContent =
  DeleteReportDefinitionResponseContent;

export type UpdateReportDefinitionResponseContent =
  typeof UpdateReportDefinitionResponseContent.Type;

export const ReportFrequency = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ReportFrequency" }),
);

export type ReportFrequency = typeof ReportFrequency.Type;

export const Format = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Format" }),
);

export type Format = typeof Format.Type;

export const S3Location = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    bucket: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(63),
      schemaPattern_5,
    ),
    prefix: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(512),
      schemaPattern_2,
    ),
  }).annotate({ identifier: "S3Location" }),
);

export type S3Location = typeof S3Location.Type;

export const S3BucketRegion = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "S3BucketRegion" }),
);

export type S3BucketRegion = typeof S3BucketRegion.Type;

export const GetReportDefinitionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      reportId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern,
      ),
      reportDescription: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1024),
        schemaPattern_2,
      ),
      reportFrequency: ReportFrequency,
      format: Format,
      destinationS3Location: S3Location,
      createdAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      lastUpdated: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }),
  );

export type GetReportDefinitionResponseContent =
  typeof GetReportDefinitionResponseContent.Type;

export const PutReportDefinitionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    reportId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern,
    ),
    reportDescription: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
      schemaPattern_2,
    ),
    reportFrequency: ReportFrequency,
    format: Format,
    destinationS3Location: S3Location,
  }),
);

export type PutReportDefinitionRequest = typeof PutReportDefinitionRequest.Type;

export const UpdateReportDefinitionRequest = PutReportDefinitionRequest;

export type UpdateReportDefinitionRequest =
  typeof UpdateReportDefinitionRequest.Type;

export const ReportDefinition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    reportId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    reportDescription: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
          schemaPattern_2,
        ),
      ),
    ),
    reportFrequency: Schema_optionalKey(
      optionalRestJsonMember(ReportFrequency),
    ),
    format: Schema_optionalKey(optionalRestJsonMember(Format)),
    destinationS3Location: Schema_optionalKey(
      optionalRestJsonMember(S3Location),
    ),
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    lastUpdatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "ReportDefinition" }),
);

export type ReportDefinition = typeof ReportDefinition.Type;

export const SourceS3Location = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    bucket: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(63),
      schemaPattern_5,
    ),
    key: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(512),
      schemaPattern_2,
    ),
    region: Schema_optionalKey(optionalRestJsonMember(S3BucketRegion)),
  }).annotate({ identifier: "SourceS3Location" }),
);

export type SourceS3Location = typeof SourceS3Location.Type;

export const ListReportDefinitionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      reportDefinitions: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ReportDefinition)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(102400),
            schemaPattern_4,
          ),
        ),
      ),
    }),
  );

export type ListReportDefinitionsResponseContent =
  typeof ListReportDefinitionsResponseContent.Type;

export const ImportApplicationUsageRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      sourceS3Location: SourceS3Location,
    }),
);

export type ImportApplicationUsageRequest =
  typeof ImportApplicationUsageRequest.Type;
