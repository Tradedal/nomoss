// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  isFinite as Schema_isFinite,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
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
  Schema_isPattern(
    new globalThis.RegExp("^[a-z0-9A-Z]+[\\.\\-\\w]*[a-z0-9A-Z]+$", "u"),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9]+$", "u")),
);

export const GetExportRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    exportArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
    ),
  }),
);

export type GetExportRequest = typeof GetExportRequest.Type;

export const InvalidParameterValueException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      message: Schema_String,
    }),
);

export type InvalidParameterValueException =
  typeof InvalidParameterValueException.Type;

export const NoSuchExportException = InvalidParameterValueException;

export type NoSuchExportException = typeof NoSuchExportException.Type;

export const ListExportsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    domainName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
  }),
);

export type ListExportsRequest = typeof ListExportsRequest.Type;

export const InvalidNextTokenException = InvalidParameterValueException;

export type InvalidNextTokenException = typeof InvalidNextTokenException.Type;

export const NoSuchDomainException = InvalidParameterValueException;

export type NoSuchDomainException = typeof NoSuchDomainException.Type;

export const StartDomainExportResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      clientToken: Schema_String.check(Schema_isMinLength(1)),
      exportArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
      ),
      requestedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }),
  );

export type StartDomainExportResponseContent =
  typeof StartDomainExportResponseContent.Type;

export const ConflictException = InvalidParameterValueException;

export type ConflictException = typeof ConflictException.Type;

export const InvalidParameterCombinationException =
  InvalidParameterValueException;

export type InvalidParameterCombinationException =
  typeof InvalidParameterCombinationException.Type;

export const NumberExportsLimitExceeded = InvalidParameterValueException;

export type NumberExportsLimitExceeded = typeof NumberExportsLimitExceeded.Type;

export const ExportStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ExportStatus" }),
);

export type ExportStatus = typeof ExportStatus.Type;

export const S3SseAlgorithm = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "S3SseAlgorithm" }),
);

export type S3SseAlgorithm = typeof S3SseAlgorithm.Type;

export const ExportSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    exportArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
    ),
    exportStatus: ExportStatus,
    requestedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    domainName: Schema_String.check(Schema_isMinLength(1)),
  }).annotate({ identifier: "ExportSummary" }),
);

export type ExportSummary = typeof ExportSummary.Type;

export const GetExportResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    exportArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
    ),
    clientToken: Schema_String.check(Schema_isMinLength(1)),
    exportStatus: ExportStatus,
    domainName: Schema_String.check(Schema_isMinLength(1)),
    requestedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    s3Bucket: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(255),
      schemaPattern,
    ),
    s3KeyPrefix: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(850)),
      ),
    ),
    s3SseAlgorithm: Schema_optionalKey(optionalRestJsonMember(S3SseAlgorithm)),
    s3SseKmsKeyId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    s3BucketOwner: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    failureCode: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), schemaPattern_3),
      ),
    ),
    failureMessage: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
    ),
    exportManifest: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
    ),
    itemsCount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    exportDataCutoffTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }),
);

export type GetExportResponseContent = typeof GetExportResponseContent.Type;

export const StartDomainExportRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
    ),
    domainName: Schema_String.check(Schema_isMinLength(1)),
    s3Bucket: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(255),
      schemaPattern,
    ),
    s3KeyPrefix: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(850)),
      ),
    ),
    s3SseAlgorithm: Schema_optionalKey(optionalRestJsonMember(S3SseAlgorithm)),
    s3SseKmsKeyId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    s3BucketOwner: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
  }),
);

export type StartDomainExportRequest = typeof StartDomainExportRequest.Type;

export const ListExportsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    exportSummaries: Schema_Array(ExportSummary).check(Schema_isMinLength(0)),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
  }),
);

export type ListExportsResponseContent = typeof ListExportsResponseContent.Type;
