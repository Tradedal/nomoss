// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import * as Schema from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[\\.\\-_/#A-Za-z0-9]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[\\w+=/:,.@\\-\\*]*$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[\\-a-zA-Z0-9]+$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[\\w-]*$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]+)$", "u"),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[^:*]*$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[\\w#+=/:,.@-]*$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:kms:[-a-z0-9]*:[0-9]*:key\\/[-a-z0-9]*$",
      "u",
    ),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[a-zA-Z0-9_]+$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[0-9A-Za-z]+$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^vpce-[0-9a-f]{1,64}$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[\\w_-]*$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[\\w]*$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[\\.\\-_/#A-Za-z0-9]*$", "u")),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[^:*$]*$", "u")),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^(\\^?[\\.\\-_\\/#A-Za-z0-9]{3,24})(\\|\\^?[\\.\\-_\\/#A-Za-z0-9]{3,24}){0,4}$",
      "u",
    ),
  ),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[\\w+=/:,.@-]*$", "u")),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^\\S{36,128}$", "u")),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
  ),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^!?\\*?([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)\\*?$", "u"),
  ),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[a-zA-Z_][a-zA-Z0-9_]*$", "u")),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^s3:\\/\\/[a-z0-9][\\.\\-a-z0-9]{1,61}[a-z0-9](\\/.*)?$",
      "u",
    ),
  ),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^\\d+\\.\\d+(\\.\\d+)?$", "u")),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^https:\\/\\/[\\.\\-_/#:A-Za-z0-9]+\\.com$", "u"),
  ),
);

export const InvalidParameterException = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    message: Schema.optionalKey(Schema.String),
  }),
);

export type InvalidParameterException = {
  readonly message?: typeof Schema.String.Type;
};

export const OperationAbortedException = InvalidParameterException;

export type OperationAbortedException = {
  readonly message?: typeof Schema.String.Type;
};

export const ResourceNotFoundException = InvalidParameterException;

export type ResourceNotFoundException = {
  readonly message?: typeof Schema.String.Type;
};

export const ServiceUnavailableException = InvalidParameterException;

export type ServiceUnavailableException = {
  readonly message?: typeof Schema.String.Type;
};

export const AccessDeniedException = InvalidParameterException;

export type AccessDeniedException = {
  readonly message?: typeof Schema.String.Type;
};

export const ThrottlingException = InvalidParameterException;

export type ThrottlingException = {
  readonly message?: typeof Schema.String.Type;
};

export const ValidationException = InvalidParameterException;

export type ValidationException = {
  readonly message?: typeof Schema.String.Type;
};

export const InternalServerException = InvalidParameterException;

export type InternalServerException = {
  readonly message?: typeof Schema.String.Type;
};

export const InvalidOperationException = InvalidParameterException;

export type InvalidOperationException = {
  readonly message?: typeof Schema.String.Type;
};

export const ConflictException = InvalidParameterException;

export type ConflictException = {
  readonly message?: typeof Schema.String.Type;
};

export const ServiceQuotaExceededException = InvalidParameterException;

export type ServiceQuotaExceededException = {
  readonly message?: typeof Schema.String.Type;
};

export const LimitExceededException = InvalidParameterException;

export type LimitExceededException = {
  readonly message?: typeof Schema.String.Type;
};

export const ResourceAlreadyExistsException = InvalidParameterException;

export type ResourceAlreadyExistsException = {
  readonly message?: typeof Schema.String.Type;
};

export const CreateLookupTableResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    lookupTableArn: Schema.optionalKey(Schema.String),
    createdAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }),
);

export type CreateLookupTableResponse = {
  readonly lookupTableArn?: typeof Schema.String.Type;
  readonly createdAt?: typeof Schema.Number.Type;
};

export const DeleteLookupTableRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    lookupTableArn: Schema.String,
  }),
);

export type DeleteLookupTableRequest = {
  readonly lookupTableArn: typeof Schema.String.Type;
};

export const DeleteQueryDefinitionResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      success: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
    }),
);

export type DeleteQueryDefinitionResponse = {
  readonly success?: typeof Schema.Boolean.Type;
};

export const GetLogFieldsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    dataSourceName: Schema.String,
    dataSourceType: Schema.String,
  }),
);

export type GetLogFieldsRequest = {
  readonly dataSourceName: typeof Schema.String.Type;
  readonly dataSourceType: typeof Schema.String.Type;
};

export const GetLogRecordRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    logRecordPointer: Schema.String,
    unmask: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  }),
);

export type GetLogRecordRequest = {
  readonly logRecordPointer: typeof Schema.String.Type;
  readonly unmask?: typeof Schema.Boolean.Type;
};

export const GetLookupTableRequest = DeleteLookupTableRequest;

export type GetLookupTableRequest = {
  readonly lookupTableArn: typeof Schema.String.Type;
};

export const GetStorageTierPolicyRequest = /* @__PURE__ */ initializeSchema(
  () => Schema.Record(Schema.String, Schema.Never),
);

export type GetStorageTierPolicyRequest = Readonly<
  Record<typeof Schema.String.Type, typeof Schema.Never.Type>
>;

export const UnrecognizedClientException = InvalidParameterException;

export type UnrecognizedClientException = {
  readonly message?: typeof Schema.String.Type;
};

export const StopQueryResponse = DeleteQueryDefinitionResponse;

export type StopQueryResponse = {
  readonly success?: typeof Schema.Boolean.Type;
};

export const UpdateLookupTableResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    lookupTableArn: Schema.optionalKey(Schema.String),
    lastUpdatedTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }),
);

export type UpdateLookupTableResponse = {
  readonly lookupTableArn?: typeof Schema.String.Type;
  readonly lastUpdatedTime?: typeof Schema.Number.Type;
};

export const LogGroupName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(512).annotate({
      expected: "a string with at most 512 code points",
    }),
    schemaPattern.annotate({ identifier: "LogGroupName" }),
  ),
);

export type LogGroupName = typeof Schema.String.Type;

export const KmsKeyId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(256).annotate({
      identifier: "KmsKeyId",
      expected: "a string with at most 256 code points",
    }),
  ),
);

export type KmsKeyId = typeof Schema.String.Type;

export const ResourceIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
    schemaPattern_2.annotate({ identifier: "ResourceIdentifier" }),
  ),
);

export type ResourceIdentifier = typeof Schema.String.Type;

export const DataSource = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    name: Schema.String,
    type: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "DataSource" }),
);

export type DataSource = {
  readonly name: typeof Schema.String.Type;
  readonly type?: typeof Schema.String.Type;
};

export const S3TableIntegrationSourceIdentifier =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(2048).annotate({
        identifier: "S3TableIntegrationSourceIdentifier",
        expected: "a string with at most 2048 code points",
      }),
    ),
  );

export type S3TableIntegrationSourceIdentifier = typeof Schema.String.Type;

export const ExportTaskId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(512).annotate({
      identifier: "ExportTaskId",
      expected: "a string with at most 512 code points",
    }),
  ),
);

export type ExportTaskId = typeof Schema.String.Type;

export const ImportId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
    schemaPattern_3.annotate({ identifier: "ImportId" }),
  ),
);

export type ImportId = typeof Schema.String.Type;

export const ImportStatistics = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    bytesImported: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }).annotate({ identifier: "ImportStatistics" }),
);

export type ImportStatistics = {
  readonly bytesImported?: typeof Schema.Number.Type;
};

export const ImportStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("IN_PROGRESS"),
    Schema.Literal("CANCELLED"),
    Schema.Literal("COMPLETED"),
    Schema.Literal("FAILED"),
  ]).annotate({ identifier: "ImportStatus" }),
);

export type ImportStatus = "IN_PROGRESS" | "CANCELLED" | "COMPLETED" | "FAILED";

export const DeliverySourceName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(60).annotate({
      expected: "a string with at most 60 code points",
    }),
    schemaPattern_4.annotate({ identifier: "DeliverySourceName" }),
  ),
);

export type DeliverySourceName = typeof Schema.String.Type;

export const FieldHeader = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(64).annotate({
      identifier: "FieldHeader",
      expected: "a string with at most 64 code points",
    }),
  ),
);

export type FieldHeader = typeof Schema.String.Type;

export const FieldDelimiter = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(5).annotate({
      identifier: "FieldDelimiter",
      expected: "a string with at most 5 code points",
    }),
  ),
);

export type FieldDelimiter = typeof Schema.String.Type;

export const ExportTaskName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(512).annotate({
      identifier: "ExportTaskName",
      expected: "a string with at most 512 code points",
    }),
  ),
);

export type ExportTaskName = typeof Schema.String.Type;

export const LogStreamName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(512).annotate({
      expected: "a string with at most 512 code points",
    }),
    schemaPattern_6.annotate({ identifier: "LogStreamName" }),
  ),
);

export type LogStreamName = typeof Schema.String.Type;

export const ExportDestinationBucket = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(512).annotate({
      identifier: "ExportDestinationBucket",
      expected: "a string with at most 512 code points",
    }),
  ),
);

export type ExportDestinationBucket = typeof Schema.String.Type;

export const RoleArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      identifier: "RoleArn",
      expected: "a value with a length of at least 1",
    }),
  ),
);

export type RoleArn = typeof Schema.String.Type;

export const ImportFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    startEventTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    endEventTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }).annotate({ identifier: "ImportFilter" }),
);

export type ImportFilter = {
  readonly startEventTime?: typeof Schema.Number.Type;
  readonly endEventTime?: typeof Schema.Number.Type;
};

export const LogGroupArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
    schemaPattern_7.annotate({ identifier: "LogGroupArn" }),
  ),
);

export type LogGroupArn = typeof Schema.String.Type;

export const DetectorName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      identifier: "DetectorName",
      expected: "a value with a length of at least 1",
    }),
  ),
);

export type DetectorName = typeof Schema.String.Type;

export const EvaluationFrequency = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ONE_MIN"),
    Schema.Literal("FIVE_MIN"),
    Schema.Literal("TEN_MIN"),
    Schema.Literal("FIFTEEN_MIN"),
    Schema.Literal("THIRTY_MIN"),
    Schema.Literal("ONE_HOUR"),
  ]).annotate({ identifier: "EvaluationFrequency" }),
);

export type EvaluationFrequency =
  | "ONE_MIN"
  | "FIVE_MIN"
  | "TEN_MIN"
  | "FIFTEEN_MIN"
  | "THIRTY_MIN"
  | "ONE_HOUR";

export const FilterPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(1024).annotate({
      identifier: "FilterPattern",
      expected: "a string with at most 1024 code points",
    }),
  ),
);

export type FilterPattern = typeof Schema.String.Type;

export const DetectorKmsKeyArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
    schemaPattern_8.annotate({ identifier: "DetectorKmsKeyArn" }),
  ),
);

export type DetectorKmsKeyArn = typeof Schema.String.Type;

export const AnomalyDetectorArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    schemaPattern_7.annotate({ identifier: "AnomalyDetectorArn" }),
  ),
);

export type AnomalyDetectorArn = typeof Schema.String.Type;

export const LogGroupClass = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("STANDARD"),
    Schema.Literal("INFREQUENT_ACCESS"),
    Schema.Literal("DELIVERY"),
  ]).annotate({ identifier: "LogGroupClass" }),
);

export type LogGroupClass = "STANDARD" | "INFREQUENT_ACCESS" | "DELIVERY";

export const LookupTableName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
    schemaPattern_9.annotate({ identifier: "LookupTableName" }),
  ),
);

export type LookupTableName = typeof Schema.String.Type;

export const LookupTableDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(1024).annotate({
      identifier: "LookupTableDescription",
      expected: "a string with at most 1024 code points",
    }),
  ),
);

export type LookupTableDescription = typeof Schema.String.Type;

export const TableBody = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(10485760).annotate({
      identifier: "TableBody",
      expected: "a string with at most 10485760 code points",
    }),
  ),
);

export type TableBody = typeof Schema.String.Type;

export const QueryId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(256).annotate({
      identifier: "QueryId",
      expected: "a string with at most 256 code points",
    }),
  ),
);

export type QueryId = typeof Schema.String.Type;

export const ScheduledQueryName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(300).annotate({
      identifier: "ScheduledQueryName",
      expected: "a string with at most 300 code points",
    }),
  ),
);

export type ScheduledQueryName = typeof Schema.String.Type;

export const ScheduledQueryDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(1024).annotate({
      identifier: "ScheduledQueryDescription",
      expected: "a string with at most 1024 code points",
    }),
  ),
);

export type ScheduledQueryDescription = typeof Schema.String.Type;

export const QueryLanguage = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("CWLI"),
    Schema.Literal("SQL"),
    Schema.Literal("PPL"),
  ]).annotate({ identifier: "QueryLanguage" }),
);

export type QueryLanguage = "CWLI" | "SQL" | "PPL";

export const QueryString = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(10000).annotate({
      identifier: "QueryString",
      expected: "a string with at most 10000 code points",
    }),
  ),
);

export type QueryString = typeof Schema.String.Type;

export const LogGroupIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
    schemaPattern_7.annotate({ identifier: "LogGroupIdentifier" }),
  ),
);

export type LogGroupIdentifier = typeof Schema.String.Type;

export const ScheduleExpression = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(256).annotate({
      identifier: "ScheduleExpression",
      expected: "a string with at most 256 code points",
    }),
  ),
);

export type ScheduleExpression = typeof Schema.String.Type;

export const ScheduleTimezone = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      identifier: "ScheduleTimezone",
      expected: "a value with a length of at least 1",
    }),
  ),
);

export type ScheduleTimezone = typeof Schema.String.Type;

export const ScheduledQueryState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ENABLED"),
    Schema.Literal("DISABLED"),
  ]).annotate({ identifier: "ScheduledQueryState" }),
);

export type ScheduledQueryState = "ENABLED" | "DISABLED";

export const PolicyType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("DATA_PROTECTION_POLICY"),
    Schema.Literal("SUBSCRIPTION_FILTER_POLICY"),
    Schema.Literal("FIELD_INDEX_POLICY"),
    Schema.Literal("TRANSFORMER_POLICY"),
    Schema.Literal("METRIC_EXTRACTION_POLICY"),
    Schema.Literal("RETENTION_POLICY"),
  ]).annotate({ identifier: "PolicyType" }),
);

export type PolicyType =
  | "DATA_PROTECTION_POLICY"
  | "SUBSCRIPTION_FILTER_POLICY"
  | "FIELD_INDEX_POLICY"
  | "TRANSFORMER_POLICY"
  | "METRIC_EXTRACTION_POLICY"
  | "RETENTION_POLICY";

export const DeliveryId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
    schemaPattern_10.annotate({ identifier: "DeliveryId" }),
  ),
);

export type DeliveryId = typeof Schema.String.Type;

export const DeliveryDestinationName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(60).annotate({
      expected: "a string with at most 60 code points",
    }),
    schemaPattern_4.annotate({ identifier: "DeliveryDestinationName" }),
  ),
);

export type DeliveryDestinationName = typeof Schema.String.Type;

export const DestinationName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(512).annotate({
      expected: "a string with at most 512 code points",
    }),
    schemaPattern_6.annotate({ identifier: "DestinationName" }),
  ),
);

export type DestinationName = typeof Schema.String.Type;

export const IntegrationName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(50).annotate({
      expected: "a string with at most 50 code points",
    }),
    schemaPattern.annotate({ identifier: "IntegrationName" }),
  ),
);

export type IntegrationName = typeof Schema.String.Type;

export const FilterName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(512).annotate({
      expected: "a string with at most 512 code points",
    }),
    schemaPattern_6.annotate({ identifier: "FilterName" }),
  ),
);

export type FilterName = typeof Schema.String.Type;

export const ExpectedRevisionId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      identifier: "ExpectedRevisionId",
      expected: "a value with a length of at least 1",
    }),
  ),
);

export type ExpectedRevisionId = typeof Schema.String.Type;

export const ScheduledQueryIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(300).annotate({
      identifier: "ScheduledQueryIdentifier",
      expected: "a string with at most 300 code points",
    }),
  ),
);

export type ScheduledQueryIdentifier = typeof Schema.String.Type;

export const VpcEndpointId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    schemaPattern_11.annotate({ identifier: "VpcEndpointId" }),
  ),
);

export type VpcEndpointId = typeof Schema.String.Type;

export const AccountId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(12).annotate({
      expected: "a string with at least 12 code points",
    }),
    Schema.isMaxCodePoints(12).annotate({
      expected: "a string with at most 12 code points",
    }),
    schemaPattern_12.annotate({ identifier: "AccountId" }),
  ),
);

export type AccountId = typeof Schema.String.Type;

export const NextToken = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      identifier: "NextToken",
      expected: "a value with a length of at least 1",
    }),
  ),
);

export type NextToken = typeof Schema.String.Type;

export const Service = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
    schemaPattern_13.annotate({ identifier: "Service" }),
  ),
);

export type Service = typeof Schema.String.Type;

export const LogType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
    schemaPattern_14.annotate({ identifier: "LogType" }),
  ),
);

export type LogType = typeof Schema.String.Type;

export const ResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
    schemaPattern_13.annotate({ identifier: "ResourceType" }),
  ),
);

export type ResourceType = typeof Schema.String.Type;

export const DeliveryDestinationType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("S3"),
    Schema.Literal("CWL"),
    Schema.Literal("FH"),
    Schema.Literal("XRAY"),
  ]).annotate({ identifier: "DeliveryDestinationType" }),
);

export type DeliveryDestinationType = "S3" | "CWL" | "FH" | "XRAY";

export const ExportTaskStatusCode = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("CANCELLED"),
    Schema.Literal("COMPLETED"),
    Schema.Literal("FAILED"),
    Schema.Literal("PENDING"),
    Schema.Literal("PENDING_CANCEL"),
    Schema.Literal("RUNNING"),
  ]).annotate({ identifier: "ExportTaskStatusCode" }),
);

export type ExportTaskStatusCode =
  | "CANCELLED"
  | "COMPLETED"
  | "FAILED"
  | "PENDING"
  | "PENDING_CANCEL"
  | "RUNNING";

export const IndexCategory = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("DEFAULT"),
    Schema.Literal("CUSTOM"),
    Schema.Literal("AUTO"),
    Schema.Literal("INACTIVE"),
  ]).annotate({ identifier: "IndexCategory" }),
);

export type IndexCategory = "DEFAULT" | "CUSTOM" | "AUTO" | "INACTIVE";

export const LogGroupNamePattern = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(512).annotate({
      expected: "a string with at most 512 code points",
    }),
    schemaPattern_15.annotate({ identifier: "LogGroupNamePattern" }),
  ),
);

export type LogGroupNamePattern = typeof Schema.String.Type;

export const OrderBy = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("LogStreamName"),
    Schema.Literal("LastEventTime"),
  ]).annotate({ identifier: "OrderBy" }),
);

export type OrderBy = "LogStreamName" | "LastEventTime";

export const MetricName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
    schemaPattern_16.annotate({ identifier: "MetricName" }),
  ),
);

export type MetricName = typeof Schema.String.Type;

export const MetricNamespace = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
    schemaPattern_16.annotate({ identifier: "MetricNamespace" }),
  ),
);

export type MetricNamespace = typeof Schema.String.Type;

export const QueryStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("Scheduled"),
    Schema.Literal("Running"),
    Schema.Literal("Complete"),
    Schema.Literal("Failed"),
    Schema.Literal("Cancelled"),
    Schema.Literal("Timeout"),
    Schema.Literal("Unknown"),
  ]).annotate({ identifier: "QueryStatus" }),
);

export type QueryStatus =
  | "Scheduled"
  | "Running"
  | "Complete"
  | "Failed"
  | "Cancelled"
  | "Timeout"
  | "Unknown";

export const QueryDefinitionName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(255).annotate({
      identifier: "QueryDefinitionName",
      expected: "a string with at most 255 code points",
    }),
  ),
);

export type QueryDefinitionName = typeof Schema.String.Type;

export const PolicyScope = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ACCOUNT"),
    Schema.Literal("RESOURCE"),
  ]).annotate({ identifier: "PolicyScope" }),
);

export type PolicyScope = "ACCOUNT" | "RESOURCE";

export const IntegrationType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("OPENSEARCH").annotate({ identifier: "IntegrationType" }),
);

export type IntegrationType = "OPENSEARCH";

export const IntegrationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("PROVISIONING"),
    Schema.Literal("ACTIVE"),
    Schema.Literal("FAILED"),
  ]).annotate({ identifier: "IntegrationStatus" }),
);

export type IntegrationStatus = "PROVISIONING" | "ACTIVE" | "FAILED";

export const AnomalyDetectorStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("INITIALIZING"),
    Schema.Literal("TRAINING"),
    Schema.Literal("ANALYZING"),
    Schema.Literal("FAILED"),
    Schema.Literal("DELETED"),
    Schema.Literal("PAUSED"),
  ]).annotate({ identifier: "AnomalyDetectorStatus" }),
);

export type AnomalyDetectorStatus =
  | "INITIALIZING"
  | "TRAINING"
  | "ANALYZING"
  | "FAILED"
  | "DELETED"
  | "PAUSED";

export const LogGroupField = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    name: Schema.optionalKey(Schema.String),
    percent: Schema.optionalKey(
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
  }).annotate({ identifier: "LogGroupField" }),
);

export type LogGroupField = {
  readonly name?: typeof Schema.String.Type;
  readonly percent?: typeof Schema.Number.Type;
};

export const LogObjectPointer = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(512).annotate({
      identifier: "LogObjectPointer",
      expected: "a string with at most 512 code points",
    }),
  ),
);

export type LogObjectPointer = typeof Schema.String.Type;

export const LogRecord = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, Schema.String).check(
    Schema.isPropertyNames(Schema.String).annotate({
      identifier: "LogRecord",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type LogRecord = Readonly<
  Record<typeof Schema.String.Type, typeof Schema.String.Type>
>;

export const GetQueryResultsNextToken = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(1024).annotate({
      identifier: "GetQueryResultsNextToken",
      expected: "a string with at most 1024 code points",
    }),
  ),
);

export type GetQueryResultsNextToken = typeof Schema.String.Type;

export const ResultField = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    field: Schema.optionalKey(Schema.String),
    value: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "ResultField" }),
);

export type ResultField = {
  readonly field?: typeof Schema.String.Type;
  readonly value?: typeof Schema.String.Type;
};

export const QueryStatistics = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    recordsMatched: Schema.optionalKey(
      Schema.Number.annotate({ format: "double", default: 0 }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    recordsScanned: Schema.optionalKey(
      Schema.Number.annotate({ format: "double", default: 0 }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    estimatedRecordsSkipped: Schema.optionalKey(
      Schema.Number.annotate({ format: "double", default: 0 }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    bytesScanned: Schema.optionalKey(
      Schema.Number.annotate({ format: "double", default: 0 }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    estimatedBytesSkipped: Schema.optionalKey(
      Schema.Number.annotate({ format: "double", default: 0 }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    logGroupsScanned: Schema.optionalKey(
      Schema.Number.annotate({ format: "double", default: 0 }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    resultCount: Schema.optionalKey(
      Schema.Number.annotate({ format: "double", default: 0 }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "QueryStatistics" }),
);

export type QueryStatistics = {
  readonly recordsMatched?: typeof Schema.Number.Type;
  readonly recordsScanned?: typeof Schema.Number.Type;
  readonly estimatedRecordsSkipped?: typeof Schema.Number.Type;
  readonly bytesScanned?: typeof Schema.Number.Type;
  readonly estimatedBytesSkipped?: typeof Schema.Number.Type;
  readonly logGroupsScanned?: typeof Schema.Number.Type;
  readonly resultCount?: typeof Schema.Number.Type;
};

export const EncryptionKey = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(256).annotate({
      identifier: "EncryptionKey",
      expected: "a string with at most 256 code points",
    }),
  ),
);

export type EncryptionKey = typeof Schema.String.Type;

export const ScheduleType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("CUSTOMER_MANAGED"),
    Schema.Literal("AWS_MANAGED"),
  ]).annotate({ identifier: "ScheduleType" }),
);

export type ScheduleType = "CUSTOMER_MANAGED" | "AWS_MANAGED";

export const ExecutionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("Running"),
    Schema.Literal("InvalidQuery"),
    Schema.Literal("Complete"),
    Schema.Literal("Failed"),
    Schema.Literal("Timeout"),
  ]).annotate({ identifier: "ExecutionStatus" }),
);

export type ExecutionStatus =
  | "Running"
  | "InvalidQuery"
  | "Complete"
  | "Failed"
  | "Timeout";

export const StorageTier = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("STANDARD"),
    Schema.Literal("INTELLIGENT_TIERING"),
  ]).annotate({ identifier: "StorageTier" }),
);

export type StorageTier = "STANDARD" | "INTELLIGENT_TIERING";

export const LogGroupNameRegexPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
    Schema.isMaxCodePoints(129).annotate({
      expected: "a string with at most 129 code points",
    }),
    schemaPattern_17.annotate({ identifier: "LogGroupNameRegexPattern" }),
  ),
);

export type LogGroupNameRegexPattern = typeof Schema.String.Type;

export const DataSourceFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    name: Schema.String,
    type: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "DataSourceFilter" }),
);

export type DataSourceFilter = {
  readonly name: typeof Schema.String.Type;
  readonly type?: typeof Schema.String.Type;
};

export const ListAggregateLogGroupSummariesGroupBy =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("DATA_SOURCE_NAME_TYPE_AND_FORMAT"),
      Schema.Literal("DATA_SOURCE_NAME_AND_TYPE"),
    ]).annotate({ identifier: "ListAggregateLogGroupSummariesGroupBy" }),
  );

export type ListAggregateLogGroupSummariesGroupBy =
  | "DATA_SOURCE_NAME_TYPE_AND_FORMAT"
  | "DATA_SOURCE_NAME_AND_TYPE";

export const SuppressionState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("SUPPRESSED"),
    Schema.Literal("UNSUPPRESSED"),
  ]).annotate({ identifier: "SuppressionState" }),
);

export type SuppressionState = "SUPPRESSED" | "UNSUPPRESSED";

export const IntegrationNamePrefix = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(50).annotate({
      expected: "a string with at most 50 code points",
    }),
    schemaPattern.annotate({ identifier: "IntegrationNamePrefix" }),
  ),
);

export type IntegrationNamePrefix = typeof Schema.String.Type;

export const FieldIndexName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(512).annotate({
      expected: "a string with at most 512 code points",
    }),
    schemaPattern.annotate({ identifier: "FieldIndexName" }),
  ),
);

export type FieldIndexName = typeof Schema.String.Type;

export const AmazonResourceName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(1011).annotate({
      expected: "a string with at most 1011 code points",
    }),
    schemaPattern_18.annotate({ identifier: "AmazonResourceName" }),
  ),
);

export type AmazonResourceName = typeof Schema.String.Type;

export const Scope = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("ALL").annotate({ identifier: "Scope" }),
);

export type Scope = "ALL";

export const OutputFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("json"),
    Schema.Literal("plain"),
    Schema.Literal("w3c"),
    Schema.Literal("raw"),
    Schema.Literal("parquet"),
  ]).annotate({ identifier: "OutputFormat" }),
);

export type OutputFormat = "json" | "plain" | "w3c" | "raw" | "parquet";

export const DeliveryDestinationConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      destinationResourceArn: Schema.String,
    }).annotate({ identifier: "DeliveryDestinationConfiguration" }),
  );

export type DeliveryDestinationConfiguration = {
  readonly destinationResourceArn: typeof Schema.String.Type;
};

export const DeliveryDestinationPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(51200).annotate({
      identifier: "DeliveryDestinationPolicy",
      expected: "a string with at most 51200 code points",
    }),
  ),
);

export type DeliveryDestinationPolicy = typeof Schema.String.Type;

export const TargetArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      identifier: "TargetArn",
      expected: "a value with a length of at least 1",
    }),
  ),
);

export type TargetArn = typeof Schema.String.Type;

export const AccessPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      identifier: "AccessPolicy",
      expected: "a value with a length of at least 1",
    }),
  ),
);

export type AccessPolicy = typeof Schema.String.Type;

export const PolicyDocument = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(51200).annotate({
      identifier: "PolicyDocument",
      expected: "a string with at most 51200 code points",
    }),
  ),
);

export type PolicyDocument = typeof Schema.String.Type;

export const SequenceToken = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      identifier: "SequenceToken",
      expected: "a value with a length of at least 1",
    }),
  ),
);

export type SequenceToken = typeof Schema.String.Type;

export const RejectedLogEventsInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    tooNewLogEventStartIndex: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    tooOldLogEventEndIndex: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    expiredLogEventEndIndex: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
  }).annotate({ identifier: "RejectedLogEventsInfo" }),
);

export type RejectedLogEventsInfo = {
  readonly tooNewLogEventStartIndex?: typeof Schema.Number.Type;
  readonly tooOldLogEventEndIndex?: typeof Schema.Number.Type;
  readonly expiredLogEventEndIndex?: typeof Schema.Number.Type;
};

export const FieldSelectionCriteria = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(2000).annotate({
      identifier: "FieldSelectionCriteria",
      expected: "a string with at most 2000 code points",
    }),
  ),
);

export type FieldSelectionCriteria = typeof Schema.String.Type;

export const QueryDefinitionString = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(10000).annotate({
      identifier: "QueryDefinitionString",
      expected: "a string with at most 10000 code points",
    }),
  ),
);

export type QueryDefinitionString = typeof Schema.String.Type;

export const ClientToken = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(36).annotate({
      expected: "a string with at least 36 code points",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern_19.annotate({ identifier: "ClientToken" }),
  ),
);

export type ClientToken = typeof Schema.String.Type;

export const DestinationArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      identifier: "DestinationArn",
      expected: "a value with a length of at least 1",
    }),
  ),
);

export type DestinationArn = typeof Schema.String.Type;

export const Distribution = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("Random"),
    Schema.Literal("ByLogStream"),
  ]).annotate({ identifier: "Distribution" }),
);

export type Distribution = "Random" | "ByLogStream";

export const EventMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      identifier: "EventMessage",
      expected: "a value with a length of at least 1",
    }),
  ),
);

export type EventMessage = typeof Schema.String.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern_5.annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof Schema.String.Type;

export const AnomalyId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(36).annotate({
      expected: "a string with at least 36 code points",
    }),
    Schema.isMaxCodePoints(36).annotate({
      identifier: "AnomalyId",
      expected: "a string with at most 36 code points",
    }),
  ),
);

export type AnomalyId = typeof Schema.String.Type;

export const PatternId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(32).annotate({
      expected: "a string with at least 32 code points",
    }),
    Schema.isMaxCodePoints(32).annotate({
      identifier: "PatternId",
      expected: "a string with at most 32 code points",
    }),
  ),
);

export type PatternId = typeof Schema.String.Type;

export const SuppressionType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("LIMITED"),
    Schema.Literal("INFINITE"),
  ]).annotate({ identifier: "SuppressionType" }),
);

export type SuppressionType = "LIMITED" | "INFINITE";

export const InternalStreamingException = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    message: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "InternalStreamingException" }),
);

export type InternalStreamingException = {
  readonly message?: typeof Schema.String.Type;
};

export const FieldsData = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    data: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "FieldsData" }),
);

export type FieldsData = {
  readonly data?: typeof Schema.String.Type;
};

export const SessionStreamingException = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    message: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "SessionStreamingException" }),
);

export type SessionStreamingException = {
  readonly message?: typeof Schema.String.Type;
};

export const SessionTimeoutException = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    message: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "SessionTimeoutException" }),
);

export type SessionTimeoutException = {
  readonly message?: typeof Schema.String.Type;
};

export const DeliverySuffixPath = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(256).annotate({
      identifier: "DeliverySuffixPath",
      expected: "a string with at most 256 code points",
    }),
  ),
);

export type DeliverySuffixPath = typeof Schema.String.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
    schemaPattern_20.annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof Schema.String.Type;

export const DeliverySourceStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("ACTIVE"), Schema.Literal("INACTIVE")]).annotate(
    { identifier: "DeliverySourceStatus" },
  ),
);

export type DeliverySourceStatus = "ACTIVE" | "INACTIVE";

export const DeliverySourceStatusReason = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("RESOURCE_DELETED").annotate({
    identifier: "DeliverySourceStatusReason",
  }),
);

export type DeliverySourceStatusReason = "RESOURCE_DELETED";

export const ExportTaskExecutionInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    creationTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    completionTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }).annotate({ identifier: "ExportTaskExecutionInfo" }),
);

export type ExportTaskExecutionInfo = {
  readonly creationTime?: typeof Schema.Number.Type;
  readonly completionTime?: typeof Schema.Number.Type;
};

export const IndexType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("FACET"),
    Schema.Literal("FIELD_INDEX"),
  ]).annotate({ identifier: "IndexType" }),
);

export type IndexType = "FACET" | "FIELD_INDEX";

export const BatchId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(256).annotate({
      identifier: "BatchId",
      expected: "a string with at most 256 code points",
    }),
  ),
);

export type BatchId = typeof Schema.String.Type;

export const IndexSource = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ACCOUNT"),
    Schema.Literal("LOG_GROUP"),
  ]).annotate({ identifier: "IndexSource" }),
);

export type IndexSource = "ACCOUNT" | "LOG_GROUP";

export const DataProtectionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ACTIVATED"),
    Schema.Literal("DELETED"),
    Schema.Literal("ARCHIVED"),
    Schema.Literal("DISABLED"),
  ]).annotate({ identifier: "DataProtectionStatus" }),
);

export type DataProtectionStatus =
  | "ACTIVATED"
  | "DELETED"
  | "ARCHIVED"
  | "DISABLED";

export const InheritedProperty = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("ACCOUNT_DATA_PROTECTION").annotate({
    identifier: "InheritedProperty",
  }),
);

export type InheritedProperty = "ACCOUNT_DATA_PROTECTION";

export const UserIdentity = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(2048).annotate({
      identifier: "UserIdentity",
      expected: "a string with at most 2048 code points",
    }),
  ),
);

export type UserIdentity = typeof Schema.String.Type;

export const LogFieldName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(256).annotate({
      identifier: "LogFieldName",
      expected: "a string with at most 256 code points",
    }),
  ),
);

export type LogFieldName = typeof Schema.String.Type;

export const LogFieldType: Schema.Codec<LogFieldType> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      type: Schema.optionalKey(Schema.String),
      element: Schema.optionalKey(
        Schema.suspend((): Schema.Codec<LogFieldType> => LogFieldType),
      ),
      fields: Schema.optionalKey(
        Schema.Array(
          Schema.suspend(
            (): Schema.Codec<LogFieldsListItem> => LogFieldsListItem,
          ),
        ),
      ),
    }).annotate({ identifier: "LogFieldType" }),
  );

export type LogFieldType = {
  readonly type?: typeof Schema.String.Type;
  readonly element?: LogFieldType;
  readonly fields?: ReadonlyArray<LogFieldsListItem>;
};

export const GroupingIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    key: Schema.optionalKey(Schema.String),
    value: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "GroupingIdentifier" }),
);

export type GroupingIdentifier = {
  readonly key?: typeof Schema.String.Type;
  readonly value?: typeof Schema.String.Type;
};

export const PatternString = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      identifier: "PatternString",
      expected: "a value with a length of at least 1",
    }),
  ),
);

export type PatternString = typeof Schema.String.Type;

export const PatternRegex = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      identifier: "PatternRegex",
      expected: "a value with a length of at least 1",
    }),
  ),
);

export type PatternRegex = typeof Schema.String.Type;

export const Priority = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      identifier: "Priority",
      expected: "a value with a length of at least 1",
    }),
  ),
);

export type Priority = typeof Schema.String.Type;

export const Description = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      identifier: "Description",
      expected: "a value with a length of at least 1",
    }),
  ),
);

export type Description = typeof Schema.String.Type;

export const State = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("Active"),
    Schema.Literal("Suppressed"),
    Schema.Literal("Baseline"),
  ]).annotate({ identifier: "State" }),
);

export type State = "Active" | "Suppressed" | "Baseline";

export const Histogram = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(
    Schema.String,
    Schema.Number.annotate({ format: "int64", default: 0 }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ).check(
    Schema.isPropertyNames(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ),
    ).annotate({
      identifier: "Histogram",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Histogram = Readonly<
  Record<typeof Schema.String.Type, typeof Schema.Number.Type>
>;

export const TagFilterKey = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern_5.annotate({ identifier: "TagFilterKey" }),
  ),
);

export type TagFilterKey = typeof Schema.String.Type;

export const TagFilterValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(259).annotate({
      expected: "a string with at most 259 code points",
    }),
    schemaPattern_21.annotate({ identifier: "TagFilterValue" }),
  ),
);

export type TagFilterValue = typeof Schema.String.Type;

export const S3TableIntegrationSourceStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("ACTIVE"),
      Schema.Literal("UNHEALTHY"),
      Schema.Literal("FAILED"),
      Schema.Literal("DATA_SOURCE_DELETE_IN_PROGRESS"),
    ]).annotate({ identifier: "S3TableIntegrationSourceStatus" }),
);

export type S3TableIntegrationSourceStatus =
  | "ACTIVE"
  | "UNHEALTHY"
  | "FAILED"
  | "DATA_SOURCE_DELETE_IN_PROGRESS";

export const S3TableIntegrationSourceStatusReason =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        identifier: "S3TableIntegrationSourceStatusReason",
        expected: "a value with a length of at least 1",
      }),
    ),
  );

export type S3TableIntegrationSourceStatusReason = typeof Schema.String.Type;

export const SyslogSourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("VPCE").annotate({ identifier: "SyslogSourceType" }),
);

export type SyslogSourceType = "VPCE";

export const DeliverySourceConfigurationValue =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(255).annotate({
        identifier: "DeliverySourceConfigurationValue",
        expected: "a string with at most 255 code points",
      }),
    ),
  );

export type DeliverySourceConfigurationValue = typeof Schema.String.Type;

export const OpenSearchResourceConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    kmsKeyArn: Schema.optionalKey(Schema.String),
    dataSourceRoleArn: Schema.String,
    dashboardViewerPrincipals: Schema.Array(Schema.String),
    applicationArn: Schema.optionalKey(Schema.String),
    retentionDays: Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema.isLessThanOrEqualTo(30).annotate({
        expected: "a value less than or equal to 30",
      }),
    ),
  }).annotate({ identifier: "OpenSearchResourceConfig" }),
);

export type OpenSearchResourceConfig = {
  readonly kmsKeyArn?: typeof Schema.String.Type;
  readonly dataSourceRoleArn: typeof Schema.String.Type;
  readonly dashboardViewerPrincipals: ReadonlyArray<typeof Schema.String.Type>;
  readonly applicationArn?: typeof Schema.String.Type;
  readonly retentionDays: typeof Schema.Number.Type;
};

export const EntityRejectionErrorType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("InvalidEntity"),
    Schema.Literal("InvalidTypeValue"),
    Schema.Literal("InvalidKeyAttributes"),
    Schema.Literal("InvalidAttributes"),
    Schema.Literal("EntitySizeTooLarge"),
    Schema.Literal("UnsupportedLogGroupType"),
    Schema.Literal("MissingRequiredFields"),
  ]).annotate({ identifier: "EntityRejectionErrorType" }),
);

export type EntityRejectionErrorType =
  | "InvalidEntity"
  | "InvalidTypeValue"
  | "InvalidKeyAttributes"
  | "InvalidAttributes"
  | "EntitySizeTooLarge"
  | "UnsupportedLogGroupType"
  | "MissingRequiredFields";

export const MetricValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(100).annotate({
      identifier: "MetricValue",
      expected: "a string with at most 100 code points",
    }),
  ),
);

export type MetricValue = typeof Schema.String.Type;

export const StandardUnit = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("Seconds"),
    Schema.Literal("Microseconds"),
    Schema.Literal("Milliseconds"),
    Schema.Literal("Bytes"),
    Schema.Literal("Kilobytes"),
    Schema.Literal("Megabytes"),
    Schema.Literal("Gigabytes"),
    Schema.Literal("Terabytes"),
    Schema.Literal("Bits"),
    Schema.Literal("Kilobits"),
    Schema.Literal("Megabits"),
    Schema.Literal("Gigabits"),
    Schema.Literal("Terabits"),
    Schema.Literal("Percent"),
    Schema.Literal("Count"),
    Schema.Literal("Bytes/Second"),
    Schema.Literal("Kilobytes/Second"),
    Schema.Literal("Megabytes/Second"),
    Schema.Literal("Gigabytes/Second"),
    Schema.Literal("Terabytes/Second"),
    Schema.Literal("Bits/Second"),
    Schema.Literal("Kilobits/Second"),
    Schema.Literal("Megabits/Second"),
    Schema.Literal("Gigabits/Second"),
    Schema.Literal("Terabits/Second"),
    Schema.Literal("Count/Second"),
    Schema.Literal("None"),
  ]).annotate({ identifier: "StandardUnit" }),
);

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

export const QueryParameterName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern_22.annotate({ identifier: "QueryParameterName" }),
  ),
);

export type QueryParameterName = typeof Schema.String.Type;

export const QueryParameterDefaultValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(1024).annotate({
      identifier: "QueryParameterDefaultValue",
      expected: "a string with at most 1024 code points",
    }),
  ),
);

export type QueryParameterDefaultValue = typeof Schema.String.Type;

export const QueryParameterDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(512).annotate({
      identifier: "QueryParameterDescription",
      expected: "a string with at most 512 code points",
    }),
  ),
);

export type QueryParameterDescription = typeof Schema.String.Type;

export const QueryCompileErrorLocation = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    startCharOffset: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    endCharOffset: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
  }).annotate({ identifier: "QueryCompileErrorLocation" }),
);

export type QueryCompileErrorLocation = {
  readonly startCharOffset?: typeof Schema.Number.Type;
  readonly endCharOffset?: typeof Schema.Number.Type;
};

export const ExtractedValues = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, Schema.String).check(
    Schema.isPropertyNames(Schema.String).annotate({
      identifier: "ExtractedValues",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ExtractedValues = Readonly<
  Record<typeof Schema.String.Type, typeof Schema.String.Type>
>;

export const TransformedEventMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      identifier: "TransformedEventMessage",
      expected: "a value with a length of at least 1",
    }),
  ),
);

export type TransformedEventMessage = typeof Schema.String.Type;

export const SuppressionUnit = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("SECONDS"),
    Schema.Literal("MINUTES"),
    Schema.Literal("HOURS"),
  ]).annotate({ identifier: "SuppressionUnit" }),
);

export type SuppressionUnit = "SECONDS" | "MINUTES" | "HOURS";

export const RequestId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(256).annotate({
      identifier: "RequestId",
      expected: "a string with at most 256 code points",
    }),
  ),
);

export type RequestId = typeof Schema.String.Type;

export const SessionId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(256).annotate({
      identifier: "SessionId",
      expected: "a string with at most 256 code points",
    }),
  ),
);

export type SessionId = typeof Schema.String.Type;

export const LiveTailSessionMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    sampled: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  }).annotate({ identifier: "LiveTailSessionMetadata" }),
);

export type LiveTailSessionMetadata = {
  readonly sampled?: typeof Schema.Boolean.Type;
};

export const S3Uri = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
    schemaPattern_23.annotate({ identifier: "S3Uri" }),
  ),
);

export type S3Uri = typeof Schema.String.Type;

export const RetentionValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(12).annotate({
      identifier: "RetentionValue",
      expected: "a string with at most 12 code points",
    }),
  ),
);

export type RetentionValue = typeof Schema.String.Type;

export const DeliverySourceConfigurationSchemaField =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(256).annotate({
        identifier: "DeliverySourceConfigurationSchemaField",
        expected: "a string with at most 256 code points",
      }),
    ),
  );

export type DeliverySourceConfigurationSchemaField = typeof Schema.String.Type;

export const DeliverySourceConfigurationSchemaValueType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("string"),
      Schema.Literal("boolean"),
      Schema.Literal("int"),
      Schema.Literal("double"),
      Schema.Literal("long"),
    ]).annotate({ identifier: "DeliverySourceConfigurationSchemaValueType" }),
  );

export type DeliverySourceConfigurationSchemaValueType =
  | "string"
  | "boolean"
  | "int"
  | "double"
  | "long";

export const S3TablesDatasourceName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(256).annotate({
      identifier: "S3TablesDatasourceName",
      expected: "a string with at most 256 code points",
    }),
  ),
);

export type S3TablesDatasourceName = typeof Schema.String.Type;

export const S3TablesDatasourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(256).annotate({
      identifier: "S3TablesDatasourceType",
      expected: "a string with at most 256 code points",
    }),
  ),
);

export type S3TablesDatasourceType = typeof Schema.String.Type;

export const ScheduledQueryDestinationType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("S3"),
      Schema.Literal("LOOKUP_TABLE"),
    ]).annotate({ identifier: "ScheduledQueryDestinationType" }),
);

export type ScheduledQueryDestinationType = "S3" | "LOOKUP_TABLE";

export const ActionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("IN_PROGRESS"),
    Schema.Literal("CLIENT_ERROR"),
    Schema.Literal("FAILED"),
    Schema.Literal("COMPLETE"),
  ]).annotate({ identifier: "ActionStatus" }),
);

export type ActionStatus =
  | "IN_PROGRESS"
  | "CLIENT_ERROR"
  | "FAILED"
  | "COMPLETE";

export const QuoteCharacter = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(1).annotate({
      identifier: "QuoteCharacter",
      expected: "a string with at most 1 code points",
    }),
  ),
);

export type QuoteCharacter = typeof Schema.String.Type;

export const Delimiter = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(2).annotate({
      identifier: "Delimiter",
      expected: "a string with at most 2 code points",
    }),
  ),
);

export type Delimiter = typeof Schema.String.Type;

export const Column = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      identifier: "Column",
      expected: "a string with at most 128 code points",
    }),
  ),
);

export type Column = typeof Schema.String.Type;

export const Source = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      identifier: "Source",
      expected: "a string with at most 128 code points",
    }),
  ),
);

export type Source = typeof Schema.String.Type;

export const DestinationField = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      identifier: "DestinationField",
      expected: "a string with at most 128 code points",
    }),
  ),
);

export type DestinationField = typeof Schema.String.Type;

export const Target = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      identifier: "Target",
      expected: "a string with at most 128 code points",
    }),
  ),
);

export type Target = typeof Schema.String.Type;

export const TargetFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(64).annotate({
      identifier: "TargetFormat",
      expected: "a string with at most 64 code points",
    }),
  ),
);

export type TargetFormat = typeof Schema.String.Type;

export const MatchPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      identifier: "MatchPattern",
      expected: "a value with a length of at least 1",
    }),
  ),
);

export type MatchPattern = typeof Schema.String.Type;

export const SourceTimezone = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      identifier: "SourceTimezone",
      expected: "a value with a length of at least 1",
    }),
  ),
);

export type SourceTimezone = typeof Schema.String.Type;

export const TargetTimezone = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      identifier: "TargetTimezone",
      expected: "a value with a length of at least 1",
    }),
  ),
);

export type TargetTimezone = typeof Schema.String.Type;

export const Locale = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      identifier: "Locale",
      expected: "a value with a length of at least 1",
    }),
  ),
);

export type Locale = typeof Schema.String.Type;

export const WithKey = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      identifier: "WithKey",
      expected: "a value with a length of at least 1",
    }),
  ),
);

export type WithKey = typeof Schema.String.Type;

export const GrokMatch = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(512).annotate({
      identifier: "GrokMatch",
      expected: "a string with at most 512 code points",
    }),
  ),
);

export type GrokMatch = typeof Schema.String.Type;

export const Key = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      identifier: "Key",
      expected: "a string with at most 128 code points",
    }),
  ),
);

export type Key = typeof Schema.String.Type;

export const ValueKey = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      identifier: "ValueKey",
      expected: "a string with at most 128 code points",
    }),
  ),
);

export type ValueKey = typeof Schema.String.Type;

export const FlattenedElement = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("first"), Schema.Literal("last")]).annotate({
    identifier: "FlattenedElement",
  }),
);

export type FlattenedElement = "first" | "last";

export const ParserFieldDelimiter = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      identifier: "ParserFieldDelimiter",
      expected: "a string with at most 128 code points",
    }),
  ),
);

export type ParserFieldDelimiter = typeof Schema.String.Type;

export const KeyValueDelimiter = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      identifier: "KeyValueDelimiter",
      expected: "a string with at most 128 code points",
    }),
  ),
);

export type KeyValueDelimiter = typeof Schema.String.Type;

export const KeyPrefix = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      identifier: "KeyPrefix",
      expected: "a string with at most 128 code points",
    }),
  ),
);

export type KeyPrefix = typeof Schema.String.Type;

export const NonMatchValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      identifier: "NonMatchValue",
      expected: "a string with at most 128 code points",
    }),
  ),
);

export type NonMatchValue = typeof Schema.String.Type;

export const EventSource = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("CloudTrail"),
    Schema.Literal("Route53Resolver"),
    Schema.Literal("VPCFlow"),
    Schema.Literal("EKSAudit"),
    Schema.Literal("AWSWAF"),
  ]).annotate({ identifier: "EventSource" }),
);

export type EventSource =
  | "CloudTrail"
  | "Route53Resolver"
  | "VPCFlow"
  | "EKSAudit"
  | "AWSWAF";

export const OCSFVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("V1.1"), Schema.Literal("V1.5")]).annotate({
    identifier: "OCSFVersion",
  }),
);

export type OCSFVersion = "V1.1" | "V1.5";

export const MappingVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(10).annotate({
      expected: "a string with at most 10 code points",
    }),
    schemaPattern_24.annotate({ identifier: "MappingVersion" }),
  ),
);

export type MappingVersion = typeof Schema.String.Type;

export const TokenString = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      identifier: "TokenString",
      expected: "a value with a length of at least 1",
    }),
  ),
);

export type TokenString = typeof Schema.String.Type;

export const Enumerations = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(
    Schema.String,
    Schema.Number.annotate({ format: "int64", default: 0 }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ).check(
    Schema.isPropertyNames(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ),
    ).annotate({
      identifier: "Enumerations",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Enumerations = Readonly<
  Record<typeof Schema.String.Type, typeof Schema.Number.Type>
>;

export const InferredTokenName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      identifier: "InferredTokenName",
      expected: "a value with a length of at least 1",
    }),
  ),
);

export type InferredTokenName = typeof Schema.String.Type;

export const EntityKeyAttributesValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(512).annotate({
      identifier: "EntityKeyAttributesValue",
      expected: "a string with at most 512 code points",
    }),
  ),
);

export type EntityKeyAttributesValue = typeof Schema.String.Type;

export const EntityAttributesValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(512).annotate({
      identifier: "EntityAttributesValue",
      expected: "a string with at most 512 code points",
    }),
  ),
);

export type EntityAttributesValue = typeof Schema.String.Type;

export const DimensionsValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(255).annotate({
      identifier: "DimensionsValue",
      expected: "a string with at most 255 code points",
    }),
  ),
);

export type DimensionsValue = typeof Schema.String.Type;

export const OpenSearchDataSourceName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
    schemaPattern.annotate({ identifier: "OpenSearchDataSourceName" }),
  ),
);

export type OpenSearchDataSourceName = typeof Schema.String.Type;

export const OpenSearchApplicationEndpoint = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
      schemaPattern_25.annotate({
        identifier: "OpenSearchApplicationEndpoint",
      }),
    ),
);

export type OpenSearchApplicationEndpoint = typeof Schema.String.Type;

export const OpenSearchApplicationId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
    schemaPattern.annotate({ identifier: "OpenSearchApplicationId" }),
  ),
);

export type OpenSearchApplicationId = typeof Schema.String.Type;

export const OpenSearchCollectionEndpoint = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
      schemaPattern_25.annotate({ identifier: "OpenSearchCollectionEndpoint" }),
    ),
);

export type OpenSearchCollectionEndpoint = typeof Schema.String.Type;

export const OpenSearchWorkspaceId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
    schemaPattern.annotate({ identifier: "OpenSearchWorkspaceId" }),
  ),
);

export type OpenSearchWorkspaceId = typeof Schema.String.Type;

export const OpenSearchPolicyName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
    schemaPattern.annotate({ identifier: "OpenSearchPolicyName" }),
  ),
);

export type OpenSearchPolicyName = typeof Schema.String.Type;

export const AddKeyValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(256).annotate({
      identifier: "AddKeyValue",
      expected: "a string with at most 256 code points",
    }),
  ),
);

export type AddKeyValue = typeof Schema.String.Type;

export const RenameTo = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      identifier: "RenameTo",
      expected: "a string with at most 128 code points",
    }),
  ),
);

export type RenameTo = typeof Schema.String.Type;

export const SplitStringDelimiter = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      identifier: "SplitStringDelimiter",
      expected: "a string with at most 128 code points",
    }),
  ),
);

export type SplitStringDelimiter = typeof Schema.String.Type;

export const FromKey = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      identifier: "FromKey",
      expected: "a string with at most 128 code points",
    }),
  ),
);

export type FromKey = typeof Schema.String.Type;

export const ToKey = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      identifier: "ToKey",
      expected: "a string with at most 128 code points",
    }),
  ),
);

export type ToKey = typeof Schema.String.Type;

export const Type = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("boolean"),
    Schema.Literal("integer"),
    Schema.Literal("double"),
    Schema.Literal("string"),
  ]).annotate({ identifier: "Type" }),
);

export type Type = "boolean" | "integer" | "double" | "string";

export const OpenSearchResourceStatusType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("ACTIVE"),
      Schema.Literal("NOT_FOUND"),
      Schema.Literal("ERROR"),
    ]).annotate({ identifier: "OpenSearchResourceStatusType" }),
);

export type OpenSearchResourceStatusType = "ACTIVE" | "NOT_FOUND" | "ERROR";

export const IntegrationStatusMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      identifier: "IntegrationStatusMessage",
      expected: "a value with a length of at least 1",
    }),
  ),
);

export type IntegrationStatusMessage = typeof Schema.String.Type;

export const DeleteLogGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    logGroupName: LogGroupName,
  }),
);

export type DeleteLogGroupRequest = {
  readonly logGroupName: LogGroupName;
};

export const DeleteRetentionPolicyRequest = DeleteLogGroupRequest;

export type DeleteRetentionPolicyRequest = {
  readonly logGroupName: LogGroupName;
};

export const ListTagsLogGroupRequest = DeleteLogGroupRequest;

export type ListTagsLogGroupRequest = {
  readonly logGroupName: LogGroupName;
};

export const PutRetentionPolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    logGroupName: LogGroupName,
    retentionInDays: Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  }),
);

export type PutRetentionPolicyRequest = {
  readonly logGroupName: LogGroupName;
  readonly retentionInDays: typeof Schema.Number.Type;
};

export const AssociateKmsKeyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    logGroupName: Schema.optionalKey(LogGroupName),
    kmsKeyId: KmsKeyId,
    resourceIdentifier: Schema.optionalKey(ResourceIdentifier),
  }),
);

export type AssociateKmsKeyRequest = {
  readonly logGroupName?: LogGroupName;
  readonly kmsKeyId: KmsKeyId;
  readonly resourceIdentifier?: ResourceIdentifier;
};

export const DisassociateKmsKeyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    logGroupName: Schema.optionalKey(LogGroupName),
    resourceIdentifier: Schema.optionalKey(ResourceIdentifier),
  }),
);

export type DisassociateKmsKeyRequest = {
  readonly logGroupName?: LogGroupName;
  readonly resourceIdentifier?: ResourceIdentifier;
};

export const AssociateSourceToS3TableIntegrationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      integrationArn: Schema.String,
      dataSource: DataSource,
    }),
  );

export type AssociateSourceToS3TableIntegrationRequest = {
  readonly integrationArn: typeof Schema.String.Type;
  readonly dataSource: DataSource;
};

export const AssociateSourceToS3TableIntegrationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      identifier: Schema.optionalKey(S3TableIntegrationSourceIdentifier),
    }),
  );

export type AssociateSourceToS3TableIntegrationResponse = {
  readonly identifier?: S3TableIntegrationSourceIdentifier;
};

export const DisassociateSourceFromS3TableIntegrationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      identifier: S3TableIntegrationSourceIdentifier,
    }),
  );

export type DisassociateSourceFromS3TableIntegrationRequest = {
  readonly identifier: S3TableIntegrationSourceIdentifier;
};

export const DisassociateSourceFromS3TableIntegrationResponse =
  AssociateSourceToS3TableIntegrationResponse;

export type DisassociateSourceFromS3TableIntegrationResponse = {
  readonly identifier?: S3TableIntegrationSourceIdentifier;
};

export const CancelExportTaskRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    taskId: ExportTaskId,
  }),
);

export type CancelExportTaskRequest = {
  readonly taskId: ExportTaskId;
};

export const CreateExportTaskResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    taskId: Schema.optionalKey(ExportTaskId),
  }),
);

export type CreateExportTaskResponse = {
  readonly taskId?: ExportTaskId;
};

export const CancelImportTaskRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    importId: ImportId,
  }),
);

export type CancelImportTaskRequest = {
  readonly importId: ImportId;
};

export const CreateImportTaskResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    importId: Schema.optionalKey(ImportId),
    importDestinationArn: Schema.optionalKey(Schema.String),
    creationTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }),
);

export type CreateImportTaskResponse = {
  readonly importId?: ImportId;
  readonly importDestinationArn?: typeof Schema.String.Type;
  readonly creationTime?: typeof Schema.Number.Type;
};

export const CancelImportTaskResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    importId: Schema.optionalKey(ImportId),
    importStatistics: Schema.optionalKey(ImportStatistics),
    importStatus: Schema.optionalKey(ImportStatus),
    creationTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    lastUpdatedTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }),
);

export type CancelImportTaskResponse = {
  readonly importId?: ImportId;
  readonly importStatistics?: ImportStatistics;
  readonly importStatus?: ImportStatus;
  readonly creationTime?: typeof Schema.Number.Type;
  readonly lastUpdatedTime?: typeof Schema.Number.Type;
};

export const DeleteDeliverySourceRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      name: DeliverySourceName,
    }),
);

export type DeleteDeliverySourceRequest = {
  readonly name: DeliverySourceName;
};

export const GetDeliverySourceRequest = DeleteDeliverySourceRequest;

export type GetDeliverySourceRequest = {
  readonly name: DeliverySourceName;
};

export const RecordField = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    name: Schema.optionalKey(FieldHeader),
    mandatory: Schema.optionalKey(Schema.Boolean),
  }).annotate({ identifier: "RecordField" }),
);

export type RecordField = {
  readonly name?: FieldHeader;
  readonly mandatory?: typeof Schema.Boolean.Type;
};

export const CreateLogStreamRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    logGroupName: LogGroupName,
    logStreamName: LogStreamName,
  }),
);

export type CreateLogStreamRequest = {
  readonly logGroupName: LogGroupName;
  readonly logStreamName: LogStreamName;
};

export const DeleteLogStreamRequest = CreateLogStreamRequest;

export type DeleteLogStreamRequest = {
  readonly logGroupName: LogGroupName;
  readonly logStreamName: LogStreamName;
};

export const SearchedLogStream = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    logStreamName: Schema.optionalKey(LogStreamName),
    searchedCompletely: Schema.optionalKey(Schema.Boolean),
  }).annotate({ identifier: "SearchedLogStream" }),
);

export type SearchedLogStream = {
  readonly logStreamName?: LogStreamName;
  readonly searchedCompletely?: typeof Schema.Boolean.Type;
};

export const CreateExportTaskRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    taskName: Schema.optionalKey(ExportTaskName),
    logGroupName: LogGroupName,
    logStreamNamePrefix: Schema.optionalKey(LogStreamName),
    from: Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    to: Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    destination: ExportDestinationBucket,
    destinationPrefix: Schema.optionalKey(Schema.String),
  }),
);

export type CreateExportTaskRequest = {
  readonly taskName?: ExportTaskName;
  readonly logGroupName: LogGroupName;
  readonly logStreamNamePrefix?: LogStreamName;
  readonly from: typeof Schema.Number.Type;
  readonly to: typeof Schema.Number.Type;
  readonly destination: ExportDestinationBucket;
  readonly destinationPrefix?: typeof Schema.String.Type;
};

export const CreateImportTaskRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    importSourceArn: Schema.String,
    importRoleArn: RoleArn,
    importFilter: Schema.optionalKey(ImportFilter),
  }),
);

export type CreateImportTaskRequest = {
  readonly importSourceArn: typeof Schema.String.Type;
  readonly importRoleArn: RoleArn;
  readonly importFilter?: ImportFilter;
};

export const Import = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    importId: Schema.optionalKey(ImportId),
    importSourceArn: Schema.optionalKey(Schema.String),
    importStatus: Schema.optionalKey(ImportStatus),
    importDestinationArn: Schema.optionalKey(Schema.String),
    importStatistics: Schema.optionalKey(ImportStatistics),
    importFilter: Schema.optionalKey(ImportFilter),
    creationTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    lastUpdatedTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    errorMessage: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "Import" }),
);

export type Import = {
  readonly importId?: ImportId;
  readonly importSourceArn?: typeof Schema.String.Type;
  readonly importStatus?: ImportStatus;
  readonly importDestinationArn?: typeof Schema.String.Type;
  readonly importStatistics?: ImportStatistics;
  readonly importFilter?: ImportFilter;
  readonly creationTime?: typeof Schema.Number.Type;
  readonly lastUpdatedTime?: typeof Schema.Number.Type;
  readonly errorMessage?: typeof Schema.String.Type;
};

export const CreateLogAnomalyDetectorResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      anomalyDetectorArn: Schema.optionalKey(AnomalyDetectorArn),
    }),
  );

export type CreateLogAnomalyDetectorResponse = {
  readonly anomalyDetectorArn?: AnomalyDetectorArn;
};

export const DeleteLogAnomalyDetectorRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      anomalyDetectorArn: AnomalyDetectorArn,
    }),
);

export type DeleteLogAnomalyDetectorRequest = {
  readonly anomalyDetectorArn: AnomalyDetectorArn;
};

export const GetLogAnomalyDetectorRequest = DeleteLogAnomalyDetectorRequest;

export type GetLogAnomalyDetectorRequest = {
  readonly anomalyDetectorArn: AnomalyDetectorArn;
};

export const UpdateLogAnomalyDetectorRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      anomalyDetectorArn: AnomalyDetectorArn,
      evaluationFrequency: Schema.optionalKey(EvaluationFrequency),
      filterPattern: Schema.optionalKey(FilterPattern),
      anomalyVisibilityTime: Schema.optionalKey(
        Schema.Number.annotate({ format: "int64" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(7).annotate({
            expected: "a value greater than or equal to 7",
          }),
          Schema.isLessThanOrEqualTo(90).annotate({
            expected: "a value less than or equal to 90",
          }),
        ),
      ),
      enabled: Schema.Boolean,
    }),
);

export type UpdateLogAnomalyDetectorRequest = {
  readonly anomalyDetectorArn: AnomalyDetectorArn;
  readonly evaluationFrequency?: EvaluationFrequency;
  readonly filterPattern?: FilterPattern;
  readonly anomalyVisibilityTime?: typeof Schema.Number.Type;
  readonly enabled: typeof Schema.Boolean.Type;
};

export const LogGroupSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    logGroupName: Schema.optionalKey(LogGroupName),
    logGroupArn: Schema.optionalKey(Schema.String),
    logGroupClass: Schema.optionalKey(LogGroupClass),
  }).annotate({ identifier: "LogGroupSummary" }),
);

export type LogGroupSummary = {
  readonly logGroupName?: LogGroupName;
  readonly logGroupArn?: typeof Schema.String.Type;
  readonly logGroupClass?: LogGroupClass;
};

export const LookupTable = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    lookupTableArn: Schema.optionalKey(Schema.String),
    lookupTableName: Schema.optionalKey(LookupTableName),
    description: Schema.optionalKey(LookupTableDescription),
    tableFields: Schema.optionalKey(Schema.Array(Schema.String)),
    recordsCount: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    sizeBytes: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    lastUpdatedTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    kmsKeyId: Schema.optionalKey(KmsKeyId),
  }).annotate({ identifier: "LookupTable" }),
);

export type LookupTable = {
  readonly lookupTableArn?: typeof Schema.String.Type;
  readonly lookupTableName?: LookupTableName;
  readonly description?: LookupTableDescription;
  readonly tableFields?: ReadonlyArray<typeof Schema.String.Type>;
  readonly recordsCount?: typeof Schema.Number.Type;
  readonly sizeBytes?: typeof Schema.Number.Type;
  readonly lastUpdatedTime?: typeof Schema.Number.Type;
  readonly kmsKeyId?: KmsKeyId;
};

export const GetLookupTableResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    lookupTableArn: Schema.optionalKey(Schema.String),
    lookupTableName: Schema.optionalKey(LookupTableName),
    description: Schema.optionalKey(LookupTableDescription),
    tableBody: Schema.optionalKey(TableBody),
    sizeBytes: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    lastUpdatedTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    kmsKeyId: Schema.optionalKey(KmsKeyId),
  }),
);

export type GetLookupTableResponse = {
  readonly lookupTableArn?: typeof Schema.String.Type;
  readonly lookupTableName?: LookupTableName;
  readonly description?: LookupTableDescription;
  readonly tableBody?: TableBody;
  readonly sizeBytes?: typeof Schema.Number.Type;
  readonly lastUpdatedTime?: typeof Schema.Number.Type;
  readonly kmsKeyId?: KmsKeyId;
};

export const DeleteQueryDefinitionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      queryDefinitionId: QueryId,
    }),
);

export type DeleteQueryDefinitionRequest = {
  readonly queryDefinitionId: QueryId;
};

export const PutQueryDefinitionResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    queryDefinitionId: Schema.optionalKey(QueryId),
  }),
);

export type PutQueryDefinitionResponse = {
  readonly queryDefinitionId?: QueryId;
};

export const StartQueryResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    queryId: Schema.optionalKey(QueryId),
  }),
);

export type StartQueryResponse = {
  readonly queryId?: QueryId;
};

export const StopQueryRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    queryId: QueryId,
  }),
);

export type StopQueryRequest = {
  readonly queryId: QueryId;
};

export const UpdateLookupTableRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    lookupTableArn: Schema.String,
    description: Schema.optionalKey(LookupTableDescription),
    tableBody: Schema.optionalKey(TableBody),
    queryId: Schema.optionalKey(QueryId),
    kmsKeyId: Schema.optionalKey(KmsKeyId),
  }),
);

export type UpdateLookupTableRequest = {
  readonly lookupTableArn: typeof Schema.String.Type;
  readonly description?: LookupTableDescription;
  readonly tableBody?: TableBody;
  readonly queryId?: QueryId;
  readonly kmsKeyId?: KmsKeyId;
};

export const DeleteDataProtectionPolicyRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      logGroupIdentifier: LogGroupIdentifier,
    }),
  );

export type DeleteDataProtectionPolicyRequest = {
  readonly logGroupIdentifier: LogGroupIdentifier;
};

export const DeleteIndexPolicyRequest = DeleteDataProtectionPolicyRequest;

export type DeleteIndexPolicyRequest = {
  readonly logGroupIdentifier: LogGroupIdentifier;
};

export const DeleteTransformerRequest = DeleteDataProtectionPolicyRequest;

export type DeleteTransformerRequest = {
  readonly logGroupIdentifier: LogGroupIdentifier;
};

export const GetDataProtectionPolicyRequest = DeleteDataProtectionPolicyRequest;

export type GetDataProtectionPolicyRequest = {
  readonly logGroupIdentifier: LogGroupIdentifier;
};

export const GetDataProtectionPolicyResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      logGroupIdentifier: Schema.optionalKey(LogGroupIdentifier),
      policyDocument: Schema.optionalKey(Schema.String),
      lastUpdatedTime: Schema.optionalKey(
        Schema.Number.annotate({ format: "int64" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    }),
);

export type GetDataProtectionPolicyResponse = {
  readonly logGroupIdentifier?: LogGroupIdentifier;
  readonly policyDocument?: typeof Schema.String.Type;
  readonly lastUpdatedTime?: typeof Schema.Number.Type;
};

export const GetLogGroupFieldsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    logGroupName: Schema.optionalKey(LogGroupName),
    time: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    logGroupIdentifier: Schema.optionalKey(LogGroupIdentifier),
  }),
);

export type GetLogGroupFieldsRequest = {
  readonly logGroupName?: LogGroupName;
  readonly time?: typeof Schema.Number.Type;
  readonly logGroupIdentifier?: LogGroupIdentifier;
};

export const GetTransformerRequest = DeleteDataProtectionPolicyRequest;

export type GetTransformerRequest = {
  readonly logGroupIdentifier: LogGroupIdentifier;
};

export const PutBearerTokenAuthenticationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      logGroupIdentifier: LogGroupIdentifier,
      bearerTokenAuthenticationEnabled: Schema.Boolean,
    }),
  );

export type PutBearerTokenAuthenticationRequest = {
  readonly logGroupIdentifier: LogGroupIdentifier;
  readonly bearerTokenAuthenticationEnabled: typeof Schema.Boolean.Type;
};

export const PutDataProtectionPolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      logGroupIdentifier: LogGroupIdentifier,
      policyDocument: Schema.String,
    }),
);

export type PutDataProtectionPolicyRequest = {
  readonly logGroupIdentifier: LogGroupIdentifier;
  readonly policyDocument: typeof Schema.String.Type;
};

export const PutDataProtectionPolicyResponse = GetDataProtectionPolicyResponse;

export type PutDataProtectionPolicyResponse = {
  readonly logGroupIdentifier?: LogGroupIdentifier;
  readonly policyDocument?: typeof Schema.String.Type;
  readonly lastUpdatedTime?: typeof Schema.Number.Type;
};

export const PutLogGroupDeletionProtectionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      logGroupIdentifier: LogGroupIdentifier,
      deletionProtectionEnabled: Schema.Boolean,
    }),
  );

export type PutLogGroupDeletionProtectionRequest = {
  readonly logGroupIdentifier: LogGroupIdentifier;
  readonly deletionProtectionEnabled: typeof Schema.Boolean.Type;
};

export const StartLiveTailRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    logGroupIdentifiers: Schema.Array(LogGroupIdentifier).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(10).annotate({
        expected: "a value with a length of at most 10",
      }),
    ),
    logStreamNames: Schema.optionalKey(
      Schema.Array(LogStreamName).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
    ),
    logStreamNamePrefixes: Schema.optionalKey(
      Schema.Array(LogStreamName).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
    ),
    logEventFilterPattern: Schema.optionalKey(FilterPattern),
  }),
);

export type StartLiveTailRequest = {
  readonly logGroupIdentifiers: ReadonlyArray<LogGroupIdentifier>;
  readonly logStreamNames?: ReadonlyArray<LogStreamName>;
  readonly logStreamNamePrefixes?: ReadonlyArray<LogStreamName>;
  readonly logEventFilterPattern?: FilterPattern;
};

export const StartQueryRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    queryLanguage: Schema.optionalKey(QueryLanguage),
    logGroupName: Schema.optionalKey(LogGroupName),
    logGroupNames: Schema.optionalKey(Schema.Array(LogGroupName)),
    logGroupIdentifiers: Schema.optionalKey(Schema.Array(LogGroupIdentifier)),
    startTime: Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    endTime: Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    queryString: QueryString,
    limit: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(100000).annotate({
          expected: "a value less than or equal to 100000",
        }),
      ),
    ),
  }),
);

export type StartQueryRequest = {
  readonly queryLanguage?: QueryLanguage;
  readonly logGroupName?: LogGroupName;
  readonly logGroupNames?: ReadonlyArray<LogGroupName>;
  readonly logGroupIdentifiers?: ReadonlyArray<LogGroupIdentifier>;
  readonly startTime: typeof Schema.Number.Type;
  readonly endTime: typeof Schema.Number.Type;
  readonly queryString: QueryString;
  readonly limit?: typeof Schema.Number.Type;
};

export const CreateScheduledQueryResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      scheduledQueryArn: Schema.optionalKey(Schema.String),
      state: Schema.optionalKey(ScheduledQueryState),
    }),
);

export type CreateScheduledQueryResponse = {
  readonly scheduledQueryArn?: typeof Schema.String.Type;
  readonly state?: ScheduledQueryState;
};

export const DeleteAccountPolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    policyName: Schema.String,
    policyType: PolicyType,
    dryRun: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  }),
);

export type DeleteAccountPolicyRequest = {
  readonly policyName: typeof Schema.String.Type;
  readonly policyType: PolicyType;
  readonly dryRun?: typeof Schema.Boolean.Type;
};

export const DeleteDeliveryRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    id: DeliveryId,
  }),
);

export type DeleteDeliveryRequest = {
  readonly id: DeliveryId;
};

export const GetDeliveryRequest = DeleteDeliveryRequest;

export type GetDeliveryRequest = {
  readonly id: DeliveryId;
};

export const DeleteDeliveryDestinationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      name: DeliveryDestinationName,
    }),
  );

export type DeleteDeliveryDestinationRequest = {
  readonly name: DeliveryDestinationName;
};

export const DeleteDeliveryDestinationPolicyRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      deliveryDestinationName: DeliveryDestinationName,
    }),
  );

export type DeleteDeliveryDestinationPolicyRequest = {
  readonly deliveryDestinationName: DeliveryDestinationName;
};

export const GetDeliveryDestinationRequest = DeleteDeliveryDestinationRequest;

export type GetDeliveryDestinationRequest = {
  readonly name: DeliveryDestinationName;
};

export const GetDeliveryDestinationPolicyRequest =
  DeleteDeliveryDestinationPolicyRequest;

export type GetDeliveryDestinationPolicyRequest = {
  readonly deliveryDestinationName: DeliveryDestinationName;
};

export const DeleteDestinationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    destinationName: DestinationName,
  }),
);

export type DeleteDestinationRequest = {
  readonly destinationName: DestinationName;
};

export const DeleteIntegrationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    integrationName: IntegrationName,
    force: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  }),
);

export type DeleteIntegrationRequest = {
  readonly integrationName: IntegrationName;
  readonly force?: typeof Schema.Boolean.Type;
};

export const GetIntegrationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    integrationName: IntegrationName,
  }),
);

export type GetIntegrationRequest = {
  readonly integrationName: IntegrationName;
};

export const DeleteMetricFilterRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    logGroupName: LogGroupName,
    filterName: FilterName,
  }),
);

export type DeleteMetricFilterRequest = {
  readonly logGroupName: LogGroupName;
  readonly filterName: FilterName;
};

export const DeleteSubscriptionFilterRequest = DeleteMetricFilterRequest;

export type DeleteSubscriptionFilterRequest = {
  readonly logGroupName: LogGroupName;
  readonly filterName: FilterName;
};

export const DeleteResourcePolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      policyName: Schema.optionalKey(Schema.String),
      resourceArn: Schema.optionalKey(Schema.String),
      expectedRevisionId: Schema.optionalKey(ExpectedRevisionId),
    }),
);

export type DeleteResourcePolicyRequest = {
  readonly policyName?: typeof Schema.String.Type;
  readonly resourceArn?: typeof Schema.String.Type;
  readonly expectedRevisionId?: ExpectedRevisionId;
};

export const DeleteScheduledQueryRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      identifier: ScheduledQueryIdentifier,
    }),
);

export type DeleteScheduledQueryRequest = {
  readonly identifier: ScheduledQueryIdentifier;
};

export const GetScheduledQueryRequest = DeleteScheduledQueryRequest;

export type GetScheduledQueryRequest = {
  readonly identifier: ScheduledQueryIdentifier;
};

export const DeleteSyslogConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      logGroupIdentifier: LogGroupIdentifier,
      vpcEndpointId: Schema.optionalKey(VpcEndpointId),
    }),
  );

export type DeleteSyslogConfigurationRequest = {
  readonly logGroupIdentifier: LogGroupIdentifier;
  readonly vpcEndpointId?: VpcEndpointId;
};

export const PutSyslogConfigurationRequest = DeleteSyslogConfigurationRequest;

export type PutSyslogConfigurationRequest = {
  readonly logGroupIdentifier: LogGroupIdentifier;
  readonly vpcEndpointId?: VpcEndpointId;
};

export const DescribeAccountPoliciesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      policyType: PolicyType,
      policyName: Schema.optionalKey(Schema.String),
      accountIdentifiers: Schema.optionalKey(
        Schema.Array(AccountId).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(20).annotate({
            expected: "a value with a length of at most 20",
          }),
        ),
      ),
      nextToken: Schema.optionalKey(NextToken),
    }),
);

export type DescribeAccountPoliciesRequest = {
  readonly policyType: PolicyType;
  readonly policyName?: typeof Schema.String.Type;
  readonly accountIdentifiers?: ReadonlyArray<AccountId>;
  readonly nextToken?: NextToken;
};

export const DescribeDeliveriesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    nextToken: Schema.optionalKey(NextToken),
    limit: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(50).annotate({
          expected: "a value less than or equal to 50",
        }),
      ),
    ),
    deliverySourceNames: Schema.optionalKey(
      Schema.Array(DeliverySourceName).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(20).annotate({
          expected: "a value with a length of at most 20",
        }),
      ),
    ),
  }),
);

export type DescribeDeliveriesRequest = {
  readonly nextToken?: NextToken;
  readonly limit?: typeof Schema.Number.Type;
  readonly deliverySourceNames?: ReadonlyArray<DeliverySourceName>;
};

export const DescribeDeliveryDestinationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      nextToken: Schema.optionalKey(NextToken),
      limit: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
      names: Schema.optionalKey(
        Schema.Array(DeliveryDestinationName).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxLength(20).annotate({
            expected: "a value with a length of at most 20",
          }),
        ),
      ),
    }),
  );

export type DescribeDeliveryDestinationsRequest = {
  readonly nextToken?: NextToken;
  readonly limit?: typeof Schema.Number.Type;
  readonly names?: ReadonlyArray<DeliveryDestinationName>;
};

export const DescribeDeliverySourcesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      nextToken: Schema.optionalKey(NextToken),
      limit: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
      resourceArns: Schema.optionalKey(
        Schema.Array(Schema.String).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxLength(20).annotate({
            expected: "a value with a length of at most 20",
          }),
        ),
      ),
    }),
);

export type DescribeDeliverySourcesRequest = {
  readonly nextToken?: NextToken;
  readonly limit?: typeof Schema.Number.Type;
  readonly resourceArns?: ReadonlyArray<typeof Schema.String.Type>;
};

export const DescribeDestinationsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      DestinationNamePrefix: Schema.optionalKey(DestinationName),
      nextToken: Schema.optionalKey(NextToken),
      limit: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
    }),
);

export type DescribeDestinationsRequest = {
  readonly DestinationNamePrefix?: DestinationName;
  readonly nextToken?: NextToken;
  readonly limit?: typeof Schema.Number.Type;
};

export const DescribeImportTaskBatchesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      importId: ImportId,
      batchImportStatus: Schema.optionalKey(Schema.Array(ImportStatus)),
      limit: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
      nextToken: Schema.optionalKey(NextToken),
    }),
  );

export type DescribeImportTaskBatchesRequest = {
  readonly importId: ImportId;
  readonly batchImportStatus?: ReadonlyArray<ImportStatus>;
  readonly limit?: typeof Schema.Number.Type;
  readonly nextToken?: NextToken;
};

export const DescribeImportTasksRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    importId: Schema.optionalKey(ImportId),
    importStatus: Schema.optionalKey(ImportStatus),
    importSourceArn: Schema.optionalKey(Schema.String),
    limit: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(50).annotate({
          expected: "a value less than or equal to 50",
        }),
      ),
    ),
    nextToken: Schema.optionalKey(NextToken),
  }),
);

export type DescribeImportTasksRequest = {
  readonly importId?: ImportId;
  readonly importStatus?: ImportStatus;
  readonly importSourceArn?: typeof Schema.String.Type;
  readonly limit?: typeof Schema.Number.Type;
  readonly nextToken?: NextToken;
};

export const DescribeIndexPoliciesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      logGroupIdentifiers: Schema.Array(LogGroupIdentifier).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
      nextToken: Schema.optionalKey(NextToken),
    }),
);

export type DescribeIndexPoliciesRequest = {
  readonly logGroupIdentifiers: ReadonlyArray<LogGroupIdentifier>;
  readonly nextToken?: NextToken;
};

export const DescribeLookupTablesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      lookupTableNamePrefix: Schema.optionalKey(LookupTableName),
      maxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32", default: 0 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      nextToken: Schema.optionalKey(NextToken),
    }),
);

export type DescribeLookupTablesRequest = {
  readonly lookupTableNamePrefix?: LookupTableName;
  readonly maxResults?: typeof Schema.Number.Type;
  readonly nextToken?: NextToken;
};

export const DescribeSubscriptionFiltersRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      logGroupName: LogGroupName,
      filterNamePrefix: Schema.optionalKey(FilterName),
      nextToken: Schema.optionalKey(NextToken),
      limit: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
    }),
  );

export type DescribeSubscriptionFiltersRequest = {
  readonly logGroupName: LogGroupName;
  readonly filterNamePrefix?: FilterName;
  readonly nextToken?: NextToken;
  readonly limit?: typeof Schema.Number.Type;
};

export const FilterLogEventsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    logGroupName: Schema.optionalKey(LogGroupName),
    logGroupIdentifier: Schema.optionalKey(LogGroupIdentifier),
    logStreamNames: Schema.optionalKey(
      Schema.Array(LogStreamName).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
    ),
    logStreamNamePrefix: Schema.optionalKey(LogStreamName),
    startTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    endTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    filterPattern: Schema.optionalKey(FilterPattern),
    nextToken: Schema.optionalKey(NextToken),
    limit: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(10000).annotate({
          expected: "a value less than or equal to 10000",
        }),
      ),
    ),
    startFromHead: Schema.optionalKey(Schema.Boolean),
    interleaved: Schema.optionalKey(Schema.Boolean),
    unmask: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  }),
);

export type FilterLogEventsRequest = {
  readonly logGroupName?: LogGroupName;
  readonly logGroupIdentifier?: LogGroupIdentifier;
  readonly logStreamNames?: ReadonlyArray<LogStreamName>;
  readonly logStreamNamePrefix?: LogStreamName;
  readonly startTime?: typeof Schema.Number.Type;
  readonly endTime?: typeof Schema.Number.Type;
  readonly filterPattern?: FilterPattern;
  readonly nextToken?: NextToken;
  readonly limit?: typeof Schema.Number.Type;
  readonly startFromHead?: typeof Schema.Boolean.Type;
  readonly interleaved?: typeof Schema.Boolean.Type;
  readonly unmask?: typeof Schema.Boolean.Type;
};

export const GetLogEventsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    logGroupName: Schema.optionalKey(LogGroupName),
    logGroupIdentifier: Schema.optionalKey(LogGroupIdentifier),
    logStreamName: LogStreamName,
    startTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    endTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    nextToken: Schema.optionalKey(NextToken),
    limit: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(10000).annotate({
          expected: "a value less than or equal to 10000",
        }),
      ),
    ),
    startFromHead: Schema.optionalKey(Schema.Boolean),
    unmask: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  }),
);

export type GetLogEventsRequest = {
  readonly logGroupName?: LogGroupName;
  readonly logGroupIdentifier?: LogGroupIdentifier;
  readonly logStreamName: LogStreamName;
  readonly startTime?: typeof Schema.Number.Type;
  readonly endTime?: typeof Schema.Number.Type;
  readonly nextToken?: NextToken;
  readonly limit?: typeof Schema.Number.Type;
  readonly startFromHead?: typeof Schema.Boolean.Type;
  readonly unmask?: typeof Schema.Boolean.Type;
};

export const ListLogAnomalyDetectorsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      filterLogGroupArn: Schema.optionalKey(LogGroupArn),
      limit: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
      nextToken: Schema.optionalKey(NextToken),
    }),
);

export type ListLogAnomalyDetectorsRequest = {
  readonly filterLogGroupArn?: LogGroupArn;
  readonly limit?: typeof Schema.Number.Type;
  readonly nextToken?: NextToken;
};

export const ListLogGroupsForQueryRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      queryId: QueryId,
      nextToken: Schema.optionalKey(NextToken),
      maxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(50).annotate({
            expected: "a value greater than or equal to 50",
          }),
          Schema.isLessThanOrEqualTo(500).annotate({
            expected: "a value less than or equal to 500",
          }),
        ),
      ),
    }),
);

export type ListLogGroupsForQueryRequest = {
  readonly queryId: QueryId;
  readonly nextToken?: NextToken;
  readonly maxResults?: typeof Schema.Number.Type;
};

export const ListLogGroupsForQueryResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      logGroupIdentifiers: Schema.optionalKey(Schema.Array(LogGroupIdentifier)),
      nextToken: Schema.optionalKey(NextToken),
    }),
);

export type ListLogGroupsForQueryResponse = {
  readonly logGroupIdentifiers?: ReadonlyArray<LogGroupIdentifier>;
  readonly nextToken?: NextToken;
};

export const ListSourcesForS3TableIntegrationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      integrationArn: Schema.String,
      maxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      nextToken: Schema.optionalKey(NextToken),
    }),
  );

export type ListSourcesForS3TableIntegrationRequest = {
  readonly integrationArn: typeof Schema.String.Type;
  readonly maxResults?: typeof Schema.Number.Type;
  readonly nextToken?: NextToken;
};

export const ListSyslogConfigurationsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      logGroupIdentifier: Schema.optionalKey(LogGroupIdentifier),
      vpcEndpointId: Schema.optionalKey(VpcEndpointId),
      nextToken: Schema.optionalKey(NextToken),
      maxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32", default: 0 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
    }),
);

export type ListSyslogConfigurationsRequest = {
  readonly logGroupIdentifier?: LogGroupIdentifier;
  readonly vpcEndpointId?: VpcEndpointId;
  readonly nextToken?: NextToken;
  readonly maxResults?: typeof Schema.Number.Type;
};

export const DescribeConfigurationTemplatesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      service: Schema.optionalKey(Service),
      logTypes: Schema.optionalKey(
        Schema.Array(LogType).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxLength(10).annotate({
            expected: "a value with a length of at most 10",
          }),
        ),
      ),
      resourceTypes: Schema.optionalKey(
        Schema.Array(ResourceType).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxLength(10).annotate({
            expected: "a value with a length of at most 10",
          }),
        ),
      ),
      deliveryDestinationTypes: Schema.optionalKey(
        Schema.Array(DeliveryDestinationType).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxLength(4).annotate({
            expected: "a value with a length of at most 4",
          }),
        ),
      ),
      nextToken: Schema.optionalKey(NextToken),
      limit: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
    }),
  );

export type DescribeConfigurationTemplatesRequest = {
  readonly service?: Service;
  readonly logTypes?: ReadonlyArray<LogType>;
  readonly resourceTypes?: ReadonlyArray<ResourceType>;
  readonly deliveryDestinationTypes?: ReadonlyArray<DeliveryDestinationType>;
  readonly nextToken?: NextToken;
  readonly limit?: typeof Schema.Number.Type;
};

export const DescribeExportTasksRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    taskId: Schema.optionalKey(ExportTaskId),
    statusCode: Schema.optionalKey(ExportTaskStatusCode),
    nextToken: Schema.optionalKey(NextToken),
    limit: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(50).annotate({
          expected: "a value less than or equal to 50",
        }),
      ),
    ),
  }),
);

export type DescribeExportTasksRequest = {
  readonly taskId?: ExportTaskId;
  readonly statusCode?: ExportTaskStatusCode;
  readonly nextToken?: NextToken;
  readonly limit?: typeof Schema.Number.Type;
};

export const ExportTaskStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    code: Schema.optionalKey(ExportTaskStatusCode),
    message: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "ExportTaskStatus" }),
);

export type ExportTaskStatus = {
  readonly code?: ExportTaskStatusCode;
  readonly message?: typeof Schema.String.Type;
};

export const DescribeFieldIndexesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      logGroupIdentifiers: Schema.Array(LogGroupIdentifier).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
      indexCategories: Schema.optionalKey(
        Schema.Array(IndexCategory).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(4).annotate({
            expected: "a value with a length of at most 4",
          }),
        ),
      ),
      nextToken: Schema.optionalKey(NextToken),
    }),
);

export type DescribeFieldIndexesRequest = {
  readonly logGroupIdentifiers: ReadonlyArray<LogGroupIdentifier>;
  readonly indexCategories?: ReadonlyArray<IndexCategory>;
  readonly nextToken?: NextToken;
};

export const DescribeLogGroupsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    accountIdentifiers: Schema.optionalKey(
      Schema.Array(AccountId).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(20).annotate({
          expected: "a value with a length of at most 20",
        }),
      ),
    ),
    logGroupNamePrefix: Schema.optionalKey(LogGroupName),
    logGroupNamePattern: Schema.optionalKey(LogGroupNamePattern),
    nextToken: Schema.optionalKey(NextToken),
    limit: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(50).annotate({
          expected: "a value less than or equal to 50",
        }),
      ),
    ),
    includeLinkedAccounts: Schema.optionalKey(Schema.Boolean),
    logGroupClass: Schema.optionalKey(LogGroupClass),
    logGroupIdentifiers: Schema.optionalKey(
      Schema.Array(LogGroupIdentifier).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    ),
  }),
);

export type DescribeLogGroupsRequest = {
  readonly accountIdentifiers?: ReadonlyArray<AccountId>;
  readonly logGroupNamePrefix?: LogGroupName;
  readonly logGroupNamePattern?: LogGroupNamePattern;
  readonly nextToken?: NextToken;
  readonly limit?: typeof Schema.Number.Type;
  readonly includeLinkedAccounts?: typeof Schema.Boolean.Type;
  readonly logGroupClass?: LogGroupClass;
  readonly logGroupIdentifiers?: ReadonlyArray<LogGroupIdentifier>;
};

export const DescribeLogStreamsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    logGroupName: Schema.optionalKey(LogGroupName),
    logGroupIdentifier: Schema.optionalKey(LogGroupIdentifier),
    logStreamNamePrefix: Schema.optionalKey(LogStreamName),
    orderBy: Schema.optionalKey(OrderBy),
    descending: Schema.optionalKey(Schema.Boolean),
    nextToken: Schema.optionalKey(NextToken),
    limit: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(50).annotate({
          expected: "a value less than or equal to 50",
        }),
      ),
    ),
  }),
);

export type DescribeLogStreamsRequest = {
  readonly logGroupName?: LogGroupName;
  readonly logGroupIdentifier?: LogGroupIdentifier;
  readonly logStreamNamePrefix?: LogStreamName;
  readonly orderBy?: OrderBy;
  readonly descending?: typeof Schema.Boolean.Type;
  readonly nextToken?: NextToken;
  readonly limit?: typeof Schema.Number.Type;
};

export const DescribeMetricFiltersRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      logGroupName: Schema.optionalKey(LogGroupName),
      filterNamePrefix: Schema.optionalKey(FilterName),
      nextToken: Schema.optionalKey(NextToken),
      limit: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
      metricName: Schema.optionalKey(MetricName),
      metricNamespace: Schema.optionalKey(MetricNamespace),
    }),
);

export type DescribeMetricFiltersRequest = {
  readonly logGroupName?: LogGroupName;
  readonly filterNamePrefix?: FilterName;
  readonly nextToken?: NextToken;
  readonly limit?: typeof Schema.Number.Type;
  readonly metricName?: MetricName;
  readonly metricNamespace?: MetricNamespace;
};

export const DescribeQueriesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    logGroupName: Schema.optionalKey(LogGroupName),
    status: Schema.optionalKey(QueryStatus),
    maxResults: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    nextToken: Schema.optionalKey(NextToken),
    queryLanguage: Schema.optionalKey(QueryLanguage),
  }),
);

export type DescribeQueriesRequest = {
  readonly logGroupName?: LogGroupName;
  readonly status?: QueryStatus;
  readonly maxResults?: typeof Schema.Number.Type;
  readonly nextToken?: NextToken;
  readonly queryLanguage?: QueryLanguage;
};

export const DescribeQueryDefinitionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      queryLanguage: Schema.optionalKey(QueryLanguage),
      queryDefinitionNamePrefix: Schema.optionalKey(QueryDefinitionName),
      maxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      nextToken: Schema.optionalKey(NextToken),
    }),
);

export type DescribeQueryDefinitionsRequest = {
  readonly queryLanguage?: QueryLanguage;
  readonly queryDefinitionNamePrefix?: QueryDefinitionName;
  readonly maxResults?: typeof Schema.Number.Type;
  readonly nextToken?: NextToken;
};

export const DescribeResourcePoliciesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      nextToken: Schema.optionalKey(NextToken),
      limit: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
      resourceArn: Schema.optionalKey(Schema.String),
      policyScope: Schema.optionalKey(PolicyScope),
    }),
);

export type DescribeResourcePoliciesRequest = {
  readonly nextToken?: NextToken;
  readonly limit?: typeof Schema.Number.Type;
  readonly resourceArn?: typeof Schema.String.Type;
  readonly policyScope?: PolicyScope;
};

export const PutIntegrationResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    integrationName: Schema.optionalKey(IntegrationName),
    integrationStatus: Schema.optionalKey(IntegrationStatus),
  }),
);

export type PutIntegrationResponse = {
  readonly integrationName?: IntegrationName;
  readonly integrationStatus?: IntegrationStatus;
};

export const IntegrationSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    integrationName: Schema.optionalKey(IntegrationName),
    integrationType: Schema.optionalKey(IntegrationType),
    integrationStatus: Schema.optionalKey(IntegrationStatus),
  }).annotate({ identifier: "IntegrationSummary" }),
);

export type IntegrationSummary = {
  readonly integrationName?: IntegrationName;
  readonly integrationType?: IntegrationType;
  readonly integrationStatus?: IntegrationStatus;
};

export const GetLogAnomalyDetectorResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      detectorName: Schema.optionalKey(DetectorName),
      logGroupArnList: Schema.optionalKey(Schema.Array(LogGroupArn)),
      evaluationFrequency: Schema.optionalKey(EvaluationFrequency),
      filterPattern: Schema.optionalKey(FilterPattern),
      anomalyDetectorStatus: Schema.optionalKey(AnomalyDetectorStatus),
      kmsKeyId: Schema.optionalKey(KmsKeyId),
      creationTimeStamp: Schema.optionalKey(
        Schema.Number.annotate({ format: "int64", default: 0 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      lastModifiedTimeStamp: Schema.optionalKey(
        Schema.Number.annotate({ format: "int64", default: 0 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      anomalyVisibilityTime: Schema.optionalKey(
        Schema.Number.annotate({ format: "int64" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(7).annotate({
            expected: "a value greater than or equal to 7",
          }),
          Schema.isLessThanOrEqualTo(90).annotate({
            expected: "a value less than or equal to 90",
          }),
        ),
      ),
    }),
);

export type GetLogAnomalyDetectorResponse = {
  readonly detectorName?: DetectorName;
  readonly logGroupArnList?: ReadonlyArray<LogGroupArn>;
  readonly evaluationFrequency?: EvaluationFrequency;
  readonly filterPattern?: FilterPattern;
  readonly anomalyDetectorStatus?: AnomalyDetectorStatus;
  readonly kmsKeyId?: KmsKeyId;
  readonly creationTimeStamp?: typeof Schema.Number.Type;
  readonly lastModifiedTimeStamp?: typeof Schema.Number.Type;
  readonly anomalyVisibilityTime?: typeof Schema.Number.Type;
};

export const AnomalyDetector = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    anomalyDetectorArn: Schema.optionalKey(AnomalyDetectorArn),
    detectorName: Schema.optionalKey(DetectorName),
    logGroupArnList: Schema.optionalKey(Schema.Array(LogGroupArn)),
    evaluationFrequency: Schema.optionalKey(EvaluationFrequency),
    filterPattern: Schema.optionalKey(FilterPattern),
    anomalyDetectorStatus: Schema.optionalKey(AnomalyDetectorStatus),
    kmsKeyId: Schema.optionalKey(KmsKeyId),
    creationTimeStamp: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    lastModifiedTimeStamp: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    anomalyVisibilityTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(7).annotate({
          expected: "a value greater than or equal to 7",
        }),
        Schema.isLessThanOrEqualTo(90).annotate({
          expected: "a value less than or equal to 90",
        }),
      ),
    ),
  }).annotate({ identifier: "AnomalyDetector" }),
);

export type AnomalyDetector = {
  readonly anomalyDetectorArn?: AnomalyDetectorArn;
  readonly detectorName?: DetectorName;
  readonly logGroupArnList?: ReadonlyArray<LogGroupArn>;
  readonly evaluationFrequency?: EvaluationFrequency;
  readonly filterPattern?: FilterPattern;
  readonly anomalyDetectorStatus?: AnomalyDetectorStatus;
  readonly kmsKeyId?: KmsKeyId;
  readonly creationTimeStamp?: typeof Schema.Number.Type;
  readonly lastModifiedTimeStamp?: typeof Schema.Number.Type;
  readonly anomalyVisibilityTime?: typeof Schema.Number.Type;
};

export const GetLogGroupFieldsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    logGroupFields: Schema.optionalKey(Schema.Array(LogGroupField)),
  }),
);

export type GetLogGroupFieldsResponse = {
  readonly logGroupFields?: ReadonlyArray<LogGroupField>;
};

export const GetLogObjectRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    unmask: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
    logObjectPointer: LogObjectPointer,
  }),
);

export type GetLogObjectRequest = {
  readonly unmask?: typeof Schema.Boolean.Type;
  readonly logObjectPointer: LogObjectPointer;
};

export const GetLogRecordResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    logRecord: Schema.optionalKey(LogRecord),
  }),
);

export type GetLogRecordResponse = {
  readonly logRecord?: LogRecord;
};

export const GetQueryResultsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    queryId: QueryId,
    nextToken: Schema.optionalKey(GetQueryResultsNextToken),
    maxItems: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema.isLessThanOrEqualTo(10000).annotate({
          expected: "a value less than or equal to 10000",
        }),
      ),
    ),
  }),
);

export type GetQueryResultsRequest = {
  readonly queryId: QueryId;
  readonly nextToken?: GetQueryResultsNextToken;
  readonly maxItems?: typeof Schema.Number.Type;
};

export const GetQueryResultsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    queryLanguage: Schema.optionalKey(QueryLanguage),
    results: Schema.optionalKey(Schema.Array(Schema.Array(ResultField))),
    statistics: Schema.optionalKey(QueryStatistics),
    status: Schema.optionalKey(QueryStatus),
    encryptionKey: Schema.optionalKey(EncryptionKey),
    nextToken: Schema.optionalKey(GetQueryResultsNextToken),
  }),
);

export type GetQueryResultsResponse = {
  readonly queryLanguage?: QueryLanguage;
  readonly results?: ReadonlyArray<ReadonlyArray<ResultField>>;
  readonly statistics?: QueryStatistics;
  readonly status?: QueryStatus;
  readonly encryptionKey?: EncryptionKey;
  readonly nextToken?: GetQueryResultsNextToken;
};

export const ListScheduledQueriesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      maxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      nextToken: Schema.optionalKey(NextToken),
      state: Schema.optionalKey(ScheduledQueryState),
      scheduleType: Schema.optionalKey(ScheduleType),
    }),
);

export type ListScheduledQueriesRequest = {
  readonly maxResults?: typeof Schema.Number.Type;
  readonly nextToken?: NextToken;
  readonly state?: ScheduledQueryState;
  readonly scheduleType?: ScheduleType;
};

export const GetScheduledQueryHistoryRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      identifier: ScheduledQueryIdentifier,
      startTime: Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
      endTime: Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
      executionStatuses: Schema.optionalKey(Schema.Array(ExecutionStatus)),
      maxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      nextToken: Schema.optionalKey(NextToken),
    }),
);

export type GetScheduledQueryHistoryRequest = {
  readonly identifier: ScheduledQueryIdentifier;
  readonly startTime: typeof Schema.Number.Type;
  readonly endTime: typeof Schema.Number.Type;
  readonly executionStatuses?: ReadonlyArray<ExecutionStatus>;
  readonly maxResults?: typeof Schema.Number.Type;
  readonly nextToken?: NextToken;
};

export const GetStorageTierPolicyResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      storageTier: Schema.optionalKey(StorageTier),
      lastUpdatedTime: Schema.optionalKey(
        Schema.Number.annotate({ format: "int64" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    }),
);

export type GetStorageTierPolicyResponse = {
  readonly storageTier?: StorageTier;
  readonly lastUpdatedTime?: typeof Schema.Number.Type;
};

export const PutStorageTierPolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      storageTier: StorageTier,
    }),
);

export type PutStorageTierPolicyRequest = {
  readonly storageTier: StorageTier;
};

export const PutStorageTierPolicyResponse = GetStorageTierPolicyResponse;

export type PutStorageTierPolicyResponse = {
  readonly storageTier?: StorageTier;
  readonly lastUpdatedTime?: typeof Schema.Number.Type;
};

export const ListAggregateLogGroupSummariesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      accountIdentifiers: Schema.optionalKey(
        Schema.Array(AccountId).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(20).annotate({
            expected: "a value with a length of at most 20",
          }),
        ),
      ),
      includeLinkedAccounts: Schema.optionalKey(Schema.Boolean),
      logGroupClass: Schema.optionalKey(LogGroupClass),
      logGroupNamePattern: Schema.optionalKey(LogGroupNameRegexPattern),
      dataSources: Schema.optionalKey(
        Schema.Array(DataSourceFilter).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxLength(5).annotate({
            expected: "a value with a length of at most 5",
          }),
        ),
      ),
      groupBy: ListAggregateLogGroupSummariesGroupBy,
      nextToken: Schema.optionalKey(NextToken),
      limit: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
    }),
  );

export type ListAggregateLogGroupSummariesRequest = {
  readonly accountIdentifiers?: ReadonlyArray<AccountId>;
  readonly includeLinkedAccounts?: typeof Schema.Boolean.Type;
  readonly logGroupClass?: LogGroupClass;
  readonly logGroupNamePattern?: LogGroupNameRegexPattern;
  readonly dataSources?: ReadonlyArray<DataSourceFilter>;
  readonly groupBy: ListAggregateLogGroupSummariesGroupBy;
  readonly nextToken?: NextToken;
  readonly limit?: typeof Schema.Number.Type;
};

export const ListAnomaliesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    anomalyDetectorArn: Schema.optionalKey(AnomalyDetectorArn),
    suppressionState: Schema.optionalKey(SuppressionState),
    limit: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(50).annotate({
          expected: "a value less than or equal to 50",
        }),
      ),
    ),
    nextToken: Schema.optionalKey(NextToken),
  }),
);

export type ListAnomaliesRequest = {
  readonly anomalyDetectorArn?: AnomalyDetectorArn;
  readonly suppressionState?: SuppressionState;
  readonly limit?: typeof Schema.Number.Type;
  readonly nextToken?: NextToken;
};

export const ListIntegrationsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    integrationNamePrefix: Schema.optionalKey(IntegrationNamePrefix),
    integrationType: Schema.optionalKey(IntegrationType),
    integrationStatus: Schema.optionalKey(IntegrationStatus),
  }),
);

export type ListIntegrationsRequest = {
  readonly integrationNamePrefix?: IntegrationNamePrefix;
  readonly integrationType?: IntegrationType;
  readonly integrationStatus?: IntegrationStatus;
};

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    resourceArn: AmazonResourceName,
  }),
);

export type ListTagsForResourceRequest = {
  readonly resourceArn: AmazonResourceName;
};

export const TooManyTagsException = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    message: Schema.optionalKey(Schema.String),
    resourceName: Schema.optionalKey(AmazonResourceName),
  }),
);

export type TooManyTagsException = {
  readonly message?: typeof Schema.String.Type;
  readonly resourceName?: AmazonResourceName;
};

export const PutAccountPolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    policyName: Schema.String,
    policyDocument: Schema.String,
    policyType: PolicyType,
    scope: Schema.optionalKey(Scope),
    selectionCriteria: Schema.optionalKey(Schema.String),
    dryRun: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  }),
);

export type PutAccountPolicyRequest = {
  readonly policyName: typeof Schema.String.Type;
  readonly policyDocument: typeof Schema.String.Type;
  readonly policyType: PolicyType;
  readonly scope?: Scope;
  readonly selectionCriteria?: typeof Schema.String.Type;
  readonly dryRun?: typeof Schema.Boolean.Type;
};

export const AccountPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    policyName: Schema.optionalKey(Schema.String),
    policyDocument: Schema.optionalKey(Schema.String),
    lastUpdatedTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    policyType: Schema.optionalKey(PolicyType),
    scope: Schema.optionalKey(Scope),
    selectionCriteria: Schema.optionalKey(Schema.String),
    accountId: Schema.optionalKey(AccountId),
  }).annotate({ identifier: "AccountPolicy" }),
);

export type AccountPolicy = {
  readonly policyName?: typeof Schema.String.Type;
  readonly policyDocument?: typeof Schema.String.Type;
  readonly lastUpdatedTime?: typeof Schema.Number.Type;
  readonly policyType?: PolicyType;
  readonly scope?: Scope;
  readonly selectionCriteria?: typeof Schema.String.Type;
  readonly accountId?: AccountId;
};

export const PutDeliveryDestinationPolicyRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      deliveryDestinationName: DeliveryDestinationName,
      deliveryDestinationPolicy: DeliveryDestinationPolicy,
    }),
  );

export type PutDeliveryDestinationPolicyRequest = {
  readonly deliveryDestinationName: DeliveryDestinationName;
  readonly deliveryDestinationPolicy: DeliveryDestinationPolicy;
};

export const Policy = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    deliveryDestinationPolicy: Schema.optionalKey(DeliveryDestinationPolicy),
  }).annotate({ identifier: "Policy" }),
);

export type Policy = {
  readonly deliveryDestinationPolicy?: DeliveryDestinationPolicy;
};

export const PutDestinationPolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      destinationName: DestinationName,
      accessPolicy: AccessPolicy,
      forceUpdate: Schema.optionalKey(Schema.Boolean),
    }),
);

export type PutDestinationPolicyRequest = {
  readonly destinationName: DestinationName;
  readonly accessPolicy: AccessPolicy;
  readonly forceUpdate?: typeof Schema.Boolean.Type;
};

export const Destination = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    destinationName: Schema.optionalKey(DestinationName),
    targetArn: Schema.optionalKey(TargetArn),
    roleArn: Schema.optionalKey(RoleArn),
    accessPolicy: Schema.optionalKey(AccessPolicy),
    arn: Schema.optionalKey(Schema.String),
    creationTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }).annotate({ identifier: "Destination" }),
);

export type Destination = {
  readonly destinationName?: DestinationName;
  readonly targetArn?: TargetArn;
  readonly roleArn?: RoleArn;
  readonly accessPolicy?: AccessPolicy;
  readonly arn?: typeof Schema.String.Type;
  readonly creationTime?: typeof Schema.Number.Type;
};

export const PutIndexPolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    logGroupIdentifier: LogGroupIdentifier,
    policyDocument: PolicyDocument,
  }),
);

export type PutIndexPolicyRequest = {
  readonly logGroupIdentifier: LogGroupIdentifier;
  readonly policyDocument: PolicyDocument;
};

export const PutResourcePolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    policyName: Schema.optionalKey(Schema.String),
    policyDocument: Schema.optionalKey(PolicyDocument),
    resourceArn: Schema.optionalKey(Schema.String),
    expectedRevisionId: Schema.optionalKey(ExpectedRevisionId),
  }),
);

export type PutResourcePolicyRequest = {
  readonly policyName?: typeof Schema.String.Type;
  readonly policyDocument?: PolicyDocument;
  readonly resourceArn?: typeof Schema.String.Type;
  readonly expectedRevisionId?: ExpectedRevisionId;
};

export const ResourcePolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    policyName: Schema.optionalKey(Schema.String),
    policyDocument: Schema.optionalKey(PolicyDocument),
    lastUpdatedTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    policyScope: Schema.optionalKey(PolicyScope),
    resourceArn: Schema.optionalKey(Schema.String),
    revisionId: Schema.optionalKey(ExpectedRevisionId),
  }).annotate({ identifier: "ResourcePolicy" }),
);

export type ResourcePolicy = {
  readonly policyName?: typeof Schema.String.Type;
  readonly policyDocument?: PolicyDocument;
  readonly lastUpdatedTime?: typeof Schema.Number.Type;
  readonly policyScope?: PolicyScope;
  readonly resourceArn?: typeof Schema.String.Type;
  readonly revisionId?: ExpectedRevisionId;
};

export const DataAlreadyAcceptedException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      expectedSequenceToken: Schema.optionalKey(SequenceToken),
      message: Schema.optionalKey(Schema.String),
    }),
);

export type DataAlreadyAcceptedException = {
  readonly expectedSequenceToken?: SequenceToken;
  readonly message?: typeof Schema.String.Type;
};

export const InvalidSequenceTokenException = DataAlreadyAcceptedException;

export type InvalidSequenceTokenException = {
  readonly expectedSequenceToken?: SequenceToken;
  readonly message?: typeof Schema.String.Type;
};

export const LogStream = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    logStreamName: Schema.optionalKey(LogStreamName),
    creationTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    firstEventTimestamp: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    lastEventTimestamp: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    lastIngestionTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    uploadSequenceToken: Schema.optionalKey(SequenceToken),
    arn: Schema.optionalKey(Schema.String),
    storedBytes: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }).annotate({ identifier: "LogStream" }),
);

export type LogStream = {
  readonly logStreamName?: LogStreamName;
  readonly creationTime?: typeof Schema.Number.Type;
  readonly firstEventTimestamp?: typeof Schema.Number.Type;
  readonly lastEventTimestamp?: typeof Schema.Number.Type;
  readonly lastIngestionTime?: typeof Schema.Number.Type;
  readonly uploadSequenceToken?: SequenceToken;
  readonly arn?: typeof Schema.String.Type;
  readonly storedBytes?: typeof Schema.Number.Type;
};

export const PutSubscriptionFilterRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      logGroupName: LogGroupName,
      filterName: FilterName,
      filterPattern: FilterPattern,
      destinationArn: DestinationArn,
      roleArn: Schema.optionalKey(RoleArn),
      distribution: Schema.optionalKey(Distribution),
      applyOnTransformedLogs: Schema.optionalKey(
        Schema.Boolean.annotate({ default: false }),
      ),
      fieldSelectionCriteria: Schema.optionalKey(FieldSelectionCriteria),
      emitSystemFields: Schema.optionalKey(Schema.Array(Schema.String)),
    }),
);

export type PutSubscriptionFilterRequest = {
  readonly logGroupName: LogGroupName;
  readonly filterName: FilterName;
  readonly filterPattern: FilterPattern;
  readonly destinationArn: DestinationArn;
  readonly roleArn?: RoleArn;
  readonly distribution?: Distribution;
  readonly applyOnTransformedLogs?: typeof Schema.Boolean.Type;
  readonly fieldSelectionCriteria?: FieldSelectionCriteria;
  readonly emitSystemFields?: ReadonlyArray<typeof Schema.String.Type>;
};

export const SubscriptionFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    filterName: Schema.optionalKey(FilterName),
    logGroupName: Schema.optionalKey(LogGroupName),
    filterPattern: Schema.optionalKey(FilterPattern),
    destinationArn: Schema.optionalKey(DestinationArn),
    roleArn: Schema.optionalKey(RoleArn),
    distribution: Schema.optionalKey(Distribution),
    applyOnTransformedLogs: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    creationTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    fieldSelectionCriteria: Schema.optionalKey(FieldSelectionCriteria),
    emitSystemFields: Schema.optionalKey(Schema.Array(Schema.String)),
  }).annotate({ identifier: "SubscriptionFilter" }),
);

export type SubscriptionFilter = {
  readonly filterName?: FilterName;
  readonly logGroupName?: LogGroupName;
  readonly filterPattern?: FilterPattern;
  readonly destinationArn?: DestinationArn;
  readonly roleArn?: RoleArn;
  readonly distribution?: Distribution;
  readonly applyOnTransformedLogs?: typeof Schema.Boolean.Type;
  readonly creationTime?: typeof Schema.Number.Type;
  readonly fieldSelectionCriteria?: FieldSelectionCriteria;
  readonly emitSystemFields?: ReadonlyArray<typeof Schema.String.Type>;
};

export const TestMetricFilterRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    filterPattern: FilterPattern,
    logEventMessages: Schema.Array(EventMessage).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(50).annotate({
        expected: "a value with a length of at most 50",
      }),
    ),
  }),
);

export type TestMetricFilterRequest = {
  readonly filterPattern: FilterPattern;
  readonly logEventMessages: ReadonlyArray<EventMessage>;
};

export const FilteredLogEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    logStreamName: Schema.optionalKey(LogStreamName),
    timestamp: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    message: Schema.optionalKey(EventMessage),
    ingestionTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    eventId: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "FilteredLogEvent" }),
);

export type FilteredLogEvent = {
  readonly logStreamName?: LogStreamName;
  readonly timestamp?: typeof Schema.Number.Type;
  readonly message?: EventMessage;
  readonly ingestionTime?: typeof Schema.Number.Type;
  readonly eventId?: typeof Schema.String.Type;
};

export const OutputLogEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    timestamp: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    message: Schema.optionalKey(EventMessage),
    ingestionTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }).annotate({ identifier: "OutputLogEvent" }),
);

export type OutputLogEvent = {
  readonly timestamp?: typeof Schema.Number.Type;
  readonly message?: EventMessage;
  readonly ingestionTime?: typeof Schema.Number.Type;
};

export const InputLogEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    timestamp: Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    message: EventMessage,
  }).annotate({ identifier: "InputLogEvent" }),
);

export type InputLogEvent = {
  readonly timestamp: typeof Schema.Number.Type;
  readonly message: EventMessage;
};

export const LogEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    timestamp: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    message: Schema.optionalKey(EventMessage),
  }).annotate({ identifier: "LogEvent" }),
);

export type LogEvent = {
  readonly timestamp?: typeof Schema.Number.Type;
  readonly message?: EventMessage;
};

export const LiveTailSessionLogEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    logStreamName: Schema.optionalKey(LogStreamName),
    logGroupIdentifier: Schema.optionalKey(LogGroupIdentifier),
    message: Schema.optionalKey(EventMessage),
    timestamp: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    ingestionTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }).annotate({ identifier: "LiveTailSessionLogEvent" }),
);

export type LiveTailSessionLogEvent = {
  readonly logStreamName?: LogStreamName;
  readonly logGroupIdentifier?: LogGroupIdentifier;
  readonly message?: EventMessage;
  readonly timestamp?: typeof Schema.Number.Type;
  readonly ingestionTime?: typeof Schema.Number.Type;
};

export const UntagLogGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    logGroupName: LogGroupName,
    tags: Schema.Array(TagKey).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  }),
);

export type UntagLogGroupRequest = {
  readonly logGroupName: LogGroupName;
  readonly tags: ReadonlyArray<TagKey>;
};

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    resourceArn: AmazonResourceName,
    tagKeys: Schema.Array(TagKey).check(
      Schema.isMinLength(0).annotate({
        expected: "a value with a length of at least 0",
      }),
      Schema.isMaxLength(50).annotate({
        expected: "a value with a length of at most 50",
      }),
    ),
  }),
);

export type UntagResourceRequest = {
  readonly resourceArn: AmazonResourceName;
  readonly tagKeys: ReadonlyArray<TagKey>;
};

export const S3DeliveryConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    suffixPath: Schema.optionalKey(DeliverySuffixPath),
    enableHiveCompatiblePath: Schema.optionalKey(Schema.Boolean),
  }).annotate({ identifier: "S3DeliveryConfiguration" }),
);

export type S3DeliveryConfiguration = {
  readonly suffixPath?: DeliverySuffixPath;
  readonly enableHiveCompatiblePath?: typeof Schema.Boolean.Type;
};

export const Tags = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, TagValue).check(
    Schema.isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
    }),
    Schema.isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    Schema.isPropertyNames(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
        schemaPattern_5,
      ),
    ).annotate({
      identifier: "Tags",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Tags = Readonly<Record<typeof Schema.String.Type, TagValue>>;

export const FieldIndex = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    logGroupIdentifier: Schema.optionalKey(LogGroupIdentifier),
    fieldIndexName: Schema.optionalKey(FieldIndexName),
    lastScanTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    firstEventTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    lastEventTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    type: Schema.optionalKey(IndexType),
    indexCategory: Schema.optionalKey(IndexCategory),
  }).annotate({ identifier: "FieldIndex" }),
);

export type FieldIndex = {
  readonly logGroupIdentifier?: LogGroupIdentifier;
  readonly fieldIndexName?: FieldIndexName;
  readonly lastScanTime?: typeof Schema.Number.Type;
  readonly firstEventTime?: typeof Schema.Number.Type;
  readonly lastEventTime?: typeof Schema.Number.Type;
  readonly type?: IndexType;
  readonly indexCategory?: IndexCategory;
};

export const ImportBatch = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    batchId: BatchId,
    status: ImportStatus,
    errorMessage: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "ImportBatch" }),
);

export type ImportBatch = {
  readonly batchId: BatchId;
  readonly status: ImportStatus;
  readonly errorMessage?: typeof Schema.String.Type;
};

export const IndexPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    logGroupIdentifier: Schema.optionalKey(LogGroupIdentifier),
    lastUpdateTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    policyDocument: Schema.optionalKey(PolicyDocument),
    policyName: Schema.optionalKey(Schema.String),
    source: Schema.optionalKey(IndexSource),
  }).annotate({ identifier: "IndexPolicy" }),
);

export type IndexPolicy = {
  readonly logGroupIdentifier?: LogGroupIdentifier;
  readonly lastUpdateTime?: typeof Schema.Number.Type;
  readonly policyDocument?: PolicyDocument;
  readonly policyName?: typeof Schema.String.Type;
  readonly source?: IndexSource;
};

export const LogGroup = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    logGroupName: Schema.optionalKey(LogGroupName),
    creationTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    retentionInDays: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    metricFilterCount: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    arn: Schema.optionalKey(Schema.String),
    storedBytes: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    kmsKeyId: Schema.optionalKey(KmsKeyId),
    dataProtectionStatus: Schema.optionalKey(DataProtectionStatus),
    inheritedProperties: Schema.optionalKey(Schema.Array(InheritedProperty)),
    logGroupClass: Schema.optionalKey(LogGroupClass),
    logGroupArn: Schema.optionalKey(Schema.String),
    deletionProtectionEnabled: Schema.optionalKey(Schema.Boolean),
    bearerTokenAuthenticationEnabled: Schema.optionalKey(Schema.Boolean),
    retentionPolicyName: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "LogGroup" }),
);

export type LogGroup = {
  readonly logGroupName?: LogGroupName;
  readonly creationTime?: typeof Schema.Number.Type;
  readonly retentionInDays?: typeof Schema.Number.Type;
  readonly metricFilterCount?: typeof Schema.Number.Type;
  readonly arn?: typeof Schema.String.Type;
  readonly storedBytes?: typeof Schema.Number.Type;
  readonly kmsKeyId?: KmsKeyId;
  readonly dataProtectionStatus?: DataProtectionStatus;
  readonly inheritedProperties?: ReadonlyArray<InheritedProperty>;
  readonly logGroupClass?: LogGroupClass;
  readonly logGroupArn?: typeof Schema.String.Type;
  readonly deletionProtectionEnabled?: typeof Schema.Boolean.Type;
  readonly bearerTokenAuthenticationEnabled?: typeof Schema.Boolean.Type;
  readonly retentionPolicyName?: typeof Schema.String.Type;
};

export const QueryInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    queryLanguage: Schema.optionalKey(QueryLanguage),
    queryId: Schema.optionalKey(QueryId),
    queryString: Schema.optionalKey(QueryString),
    status: Schema.optionalKey(QueryStatus),
    createTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    logGroupName: Schema.optionalKey(LogGroupName),
    queryDuration: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    bytesScanned: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    userIdentity: Schema.optionalKey(UserIdentity),
  }).annotate({ identifier: "QueryInfo" }),
);

export type QueryInfo = {
  readonly queryLanguage?: QueryLanguage;
  readonly queryId?: QueryId;
  readonly queryString?: QueryString;
  readonly status?: QueryStatus;
  readonly createTime?: typeof Schema.Number.Type;
  readonly logGroupName?: LogGroupName;
  readonly queryDuration?: typeof Schema.Number.Type;
  readonly bytesScanned?: typeof Schema.Number.Type;
  readonly userIdentity?: UserIdentity;
};

export const LogFieldsListItem: Schema.Codec<LogFieldsListItem> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      logFieldName: Schema.optionalKey(LogFieldName),
      logFieldType: Schema.optionalKey(LogFieldType),
    }).annotate({ identifier: "LogFieldsListItem" }),
  );

export type LogFieldsListItem = {
  readonly logFieldName?: LogFieldName;
  readonly logFieldType?: LogFieldType;
};

export const AggregateLogGroupSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    logGroupCount: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    groupingIdentifiers: Schema.optionalKey(Schema.Array(GroupingIdentifier)),
  }).annotate({ identifier: "AggregateLogGroupSummary" }),
);

export type AggregateLogGroupSummary = {
  readonly logGroupCount?: typeof Schema.Number.Type;
  readonly groupingIdentifiers?: ReadonlyArray<GroupingIdentifier>;
};

export const TagFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    key: TagFilterKey,
    values: Schema.optionalKey(
      Schema.Array(TagFilterValue).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
    ),
  }).annotate({ identifier: "TagFilter" }),
);

export type TagFilter = {
  readonly key: TagFilterKey;
  readonly values?: ReadonlyArray<TagFilterValue>;
};

export const S3TableIntegrationSource = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    identifier: Schema.optionalKey(S3TableIntegrationSourceIdentifier),
    dataSource: Schema.optionalKey(DataSource),
    status: Schema.optionalKey(S3TableIntegrationSourceStatus),
    statusReason: Schema.optionalKey(S3TableIntegrationSourceStatusReason),
    createdTimeStamp: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    parentSourceIdentifier: Schema.optionalKey(
      S3TableIntegrationSourceIdentifier,
    ),
  }).annotate({ identifier: "S3TableIntegrationSource" }),
);

export type S3TableIntegrationSource = {
  readonly identifier?: S3TableIntegrationSourceIdentifier;
  readonly dataSource?: DataSource;
  readonly status?: S3TableIntegrationSourceStatus;
  readonly statusReason?: S3TableIntegrationSourceStatusReason;
  readonly createdTimeStamp?: typeof Schema.Number.Type;
  readonly parentSourceIdentifier?: S3TableIntegrationSourceIdentifier;
};

export const SyslogConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    logGroupArn: Schema.optionalKey(LogGroupArn),
    sourceType: Schema.optionalKey(SyslogSourceType),
    vpcEndpointId: Schema.optionalKey(VpcEndpointId),
    createdAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }).annotate({ identifier: "SyslogConfiguration" }),
);

export type SyslogConfiguration = {
  readonly logGroupArn?: LogGroupArn;
  readonly sourceType?: SyslogSourceType;
  readonly vpcEndpointId?: VpcEndpointId;
  readonly createdAt?: typeof Schema.Number.Type;
};

export const DeliverySourceConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Record(Schema.String, DeliverySourceConfigurationValue).check(
      Schema.isPropertyNames(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        ),
      ).annotate({
        identifier: "DeliverySourceConfiguration",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type DeliverySourceConfiguration = Readonly<
  Record<typeof Schema.String.Type, DeliverySourceConfigurationValue>
>;

export const ResourceConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union(
    [
      Schema.Struct({
        openSearchResourceConfig: OpenSearchResourceConfig,
      }).annotate({ title: "openSearchResourceConfig" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ResourceConfig" }),
);

export type ResourceConfig = {
  readonly openSearchResourceConfig: OpenSearchResourceConfig;
};

export const RejectedEntityInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    errorType: EntityRejectionErrorType,
  }).annotate({ identifier: "RejectedEntityInfo" }),
);

export type RejectedEntityInfo = {
  readonly errorType: EntityRejectionErrorType;
};

export const QueryParameter = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    name: QueryParameterName,
    defaultValue: Schema.optionalKey(QueryParameterDefaultValue),
    description: Schema.optionalKey(QueryParameterDescription),
  }).annotate({ identifier: "QueryParameter" }),
);

export type QueryParameter = {
  readonly name: QueryParameterName;
  readonly defaultValue?: QueryParameterDefaultValue;
  readonly description?: QueryParameterDescription;
};

export const QueryCompileError = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    location: Schema.optionalKey(QueryCompileErrorLocation),
    message: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "QueryCompileError" }),
);

export type QueryCompileError = {
  readonly location?: QueryCompileErrorLocation;
  readonly message?: typeof Schema.String.Type;
};

export const MetricFilterMatchRecord = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    eventNumber: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    eventMessage: Schema.optionalKey(EventMessage),
    extractedValues: Schema.optionalKey(ExtractedValues),
  }).annotate({ identifier: "MetricFilterMatchRecord" }),
);

export type MetricFilterMatchRecord = {
  readonly eventNumber?: typeof Schema.Number.Type;
  readonly eventMessage?: EventMessage;
  readonly extractedValues?: ExtractedValues;
};

export const TransformedLogRecord = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    eventNumber: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    eventMessage: Schema.optionalKey(EventMessage),
    transformedEventMessage: Schema.optionalKey(TransformedEventMessage),
  }).annotate({ identifier: "TransformedLogRecord" }),
);

export type TransformedLogRecord = {
  readonly eventNumber?: typeof Schema.Number.Type;
  readonly eventMessage?: EventMessage;
  readonly transformedEventMessage?: TransformedEventMessage;
};

export const SuppressionPeriod = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    value: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    suppressionUnit: Schema.optionalKey(SuppressionUnit),
  }).annotate({ identifier: "SuppressionPeriod" }),
);

export type SuppressionPeriod = {
  readonly value?: typeof Schema.Number.Type;
  readonly suppressionUnit?: SuppressionUnit;
};

export const LiveTailSessionStart = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    requestId: Schema.optionalKey(RequestId),
    sessionId: Schema.optionalKey(SessionId),
    logGroupIdentifiers: Schema.optionalKey(
      Schema.Array(LogGroupIdentifier).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
    ),
    logStreamNames: Schema.optionalKey(
      Schema.Array(LogStreamName).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
    ),
    logStreamNamePrefixes: Schema.optionalKey(
      Schema.Array(LogStreamName).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
    ),
    logEventFilterPattern: Schema.optionalKey(FilterPattern),
  }).annotate({ identifier: "LiveTailSessionStart" }),
);

export type LiveTailSessionStart = {
  readonly requestId?: RequestId;
  readonly sessionId?: SessionId;
  readonly logGroupIdentifiers?: ReadonlyArray<LogGroupIdentifier>;
  readonly logStreamNames?: ReadonlyArray<LogStreamName>;
  readonly logStreamNamePrefixes?: ReadonlyArray<LogStreamName>;
  readonly logEventFilterPattern?: FilterPattern;
};

export const S3Configuration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    destinationIdentifier: S3Uri,
    roleArn: RoleArn,
    ownerAccountId: Schema.optionalKey(AccountId),
    kmsKeyId: Schema.optionalKey(KmsKeyId),
  }).annotate({ identifier: "S3Configuration" }),
);

export type S3Configuration = {
  readonly destinationIdentifier: S3Uri;
  readonly roleArn: RoleArn;
  readonly ownerAccountId?: AccountId;
  readonly kmsKeyId?: KmsKeyId;
};

export const LogGroupImpact = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    logGroupName: Schema.optionalKey(LogGroupName),
    currentRetention: Schema.optionalKey(RetentionValue),
    proposedRetention: Schema.optionalKey(RetentionValue),
    storedBytes: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }).annotate({ identifier: "LogGroupImpact" }),
);

export type LogGroupImpact = {
  readonly logGroupName?: LogGroupName;
  readonly currentRetention?: RetentionValue;
  readonly proposedRetention?: RetentionValue;
  readonly storedBytes?: typeof Schema.Number.Type;
};

export const DeliverySourceConfigurationSchema =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      keyName: DeliverySourceConfigurationSchemaField,
      valueType: DeliverySourceConfigurationSchemaValueType,
      defaultValue: DeliverySourceConfigurationSchemaField,
      supportedValues: Schema.optionalKey(
        Schema.Array(DeliverySourceConfigurationSchemaField),
      ),
      minValue: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      maxValue: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    }).annotate({ identifier: "DeliverySourceConfigurationSchema" }),
  );

export type DeliverySourceConfigurationSchema = {
  readonly keyName: DeliverySourceConfigurationSchemaField;
  readonly valueType: DeliverySourceConfigurationSchemaValueType;
  readonly defaultValue: DeliverySourceConfigurationSchemaField;
  readonly supportedValues?: ReadonlyArray<DeliverySourceConfigurationSchemaField>;
  readonly minValue?: typeof Schema.Number.Type;
  readonly maxValue?: typeof Schema.Number.Type;
};

export const S3TablesIntegration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    datasourceName: Schema.optionalKey(S3TablesDatasourceName),
    datasourceType: Schema.optionalKey(S3TablesDatasourceType),
  }).annotate({ identifier: "S3TablesIntegration" }),
);

export type S3TablesIntegration = {
  readonly datasourceName?: S3TablesDatasourceName;
  readonly datasourceType?: S3TablesDatasourceType;
};

export const ScheduledQueryDestination = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    destinationType: Schema.optionalKey(ScheduledQueryDestinationType),
    destinationIdentifier: Schema.optionalKey(Schema.String),
    status: Schema.optionalKey(ActionStatus),
    processedIdentifier: Schema.optionalKey(Schema.String),
    errorMessage: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "ScheduledQueryDestination" }),
);

export type ScheduledQueryDestination = {
  readonly destinationType?: ScheduledQueryDestinationType;
  readonly destinationIdentifier?: typeof Schema.String.Type;
  readonly status?: ActionStatus;
  readonly processedIdentifier?: typeof Schema.String.Type;
  readonly errorMessage?: typeof Schema.String.Type;
};

export const ParseCloudfront = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    source: Schema.optionalKey(Source),
  }).annotate({ identifier: "ParseCloudfront" }),
);

export type ParseCloudfront = {
  readonly source?: Source;
};

export const ParseRoute53 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    source: Schema.optionalKey(Source),
  }).annotate({ identifier: "ParseRoute53" }),
);

export type ParseRoute53 = {
  readonly source?: Source;
};

export const ParsePostgres = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    source: Schema.optionalKey(Source),
  }).annotate({ identifier: "ParsePostgres" }),
);

export type ParsePostgres = {
  readonly source?: Source;
};

export const ParseVPC = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    source: Schema.optionalKey(Source),
  }).annotate({ identifier: "ParseVPC" }),
);

export type ParseVPC = {
  readonly source?: Source;
};

export const ParseWAF = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    source: Schema.optionalKey(Source),
  }).annotate({ identifier: "ParseWAF" }),
);

export type ParseWAF = {
  readonly source?: Source;
};

export const CSV = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    quoteCharacter: Schema.optionalKey(QuoteCharacter),
    delimiter: Schema.optionalKey(Delimiter),
    columns: Schema.optionalKey(
      Schema.Array(Column).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
    ),
    source: Schema.optionalKey(Source),
    destination: Schema.optionalKey(DestinationField),
  }).annotate({ identifier: "CSV" }),
);

export type CSV = {
  readonly quoteCharacter?: QuoteCharacter;
  readonly delimiter?: Delimiter;
  readonly columns?: ReadonlyArray<Column>;
  readonly source?: Source;
  readonly destination?: DestinationField;
};

export const ParseJSON = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    source: Schema.optionalKey(Source),
    destination: Schema.optionalKey(DestinationField),
  }).annotate({ identifier: "ParseJSON" }),
);

export type ParseJSON = {
  readonly source?: Source;
  readonly destination?: DestinationField;
};

export const CopyValueEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    source: Source,
    target: Target,
    overwriteIfExists: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
  }).annotate({ identifier: "CopyValueEntry" }),
);

export type CopyValueEntry = {
  readonly source: Source;
  readonly target: Target;
  readonly overwriteIfExists?: typeof Schema.Boolean.Type;
};

export const MoveKeyEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    source: Source,
    target: Target,
    overwriteIfExists: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
  }).annotate({ identifier: "MoveKeyEntry" }),
);

export type MoveKeyEntry = {
  readonly source: Source;
  readonly target: Target;
  readonly overwriteIfExists?: typeof Schema.Boolean.Type;
};

export const DateTimeConverter = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    source: Source,
    target: Target,
    targetFormat: Schema.optionalKey(TargetFormat),
    matchPatterns: Schema.Array(MatchPattern).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(5).annotate({
        expected: "a value with a length of at most 5",
      }),
    ),
    sourceTimezone: Schema.optionalKey(SourceTimezone),
    targetTimezone: Schema.optionalKey(TargetTimezone),
    locale: Schema.optionalKey(Locale),
  }).annotate({ identifier: "DateTimeConverter" }),
);

export type DateTimeConverter = {
  readonly source: Source;
  readonly target: Target;
  readonly targetFormat?: TargetFormat;
  readonly matchPatterns: ReadonlyArray<MatchPattern>;
  readonly sourceTimezone?: SourceTimezone;
  readonly targetTimezone?: TargetTimezone;
  readonly locale?: Locale;
};

export const DeleteKeys = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    withKeys: Schema.Array(WithKey).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(5).annotate({
        expected: "a value with a length of at most 5",
      }),
    ),
  }).annotate({ identifier: "DeleteKeys" }),
);

export type DeleteKeys = {
  readonly withKeys: ReadonlyArray<WithKey>;
};

export const LowerCaseString = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    withKeys: Schema.Array(WithKey).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(10).annotate({
        expected: "a value with a length of at most 10",
      }),
    ),
  }).annotate({ identifier: "LowerCaseString" }),
);

export type LowerCaseString = {
  readonly withKeys: ReadonlyArray<WithKey>;
};

export const TrimString = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    withKeys: Schema.Array(WithKey).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(10).annotate({
        expected: "a value with a length of at most 10",
      }),
    ),
  }).annotate({ identifier: "TrimString" }),
);

export type TrimString = {
  readonly withKeys: ReadonlyArray<WithKey>;
};

export const UpperCaseString = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    withKeys: Schema.Array(WithKey).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(10).annotate({
        expected: "a value with a length of at most 10",
      }),
    ),
  }).annotate({ identifier: "UpperCaseString" }),
);

export type UpperCaseString = {
  readonly withKeys: ReadonlyArray<WithKey>;
};

export const Grok = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    source: Schema.optionalKey(Source),
    match: GrokMatch,
  }).annotate({ identifier: "Grok" }),
);

export type Grok = {
  readonly source?: Source;
  readonly match: GrokMatch;
};

export const ListToMap = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    source: Source,
    key: Key,
    valueKey: Schema.optionalKey(ValueKey),
    target: Schema.optionalKey(Target),
    flatten: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
    flattenedElement: Schema.optionalKey(FlattenedElement),
  }).annotate({ identifier: "ListToMap" }),
);

export type ListToMap = {
  readonly source: Source;
  readonly key: Key;
  readonly valueKey?: ValueKey;
  readonly target?: Target;
  readonly flatten?: typeof Schema.Boolean.Type;
  readonly flattenedElement?: FlattenedElement;
};

export const ParseKeyValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    source: Schema.optionalKey(Source),
    destination: Schema.optionalKey(DestinationField),
    fieldDelimiter: Schema.optionalKey(ParserFieldDelimiter),
    keyValueDelimiter: Schema.optionalKey(KeyValueDelimiter),
    keyPrefix: Schema.optionalKey(KeyPrefix),
    nonMatchValue: Schema.optionalKey(NonMatchValue),
    overwriteIfExists: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
  }).annotate({ identifier: "ParseKeyValue" }),
);

export type ParseKeyValue = {
  readonly source?: Source;
  readonly destination?: DestinationField;
  readonly fieldDelimiter?: ParserFieldDelimiter;
  readonly keyValueDelimiter?: KeyValueDelimiter;
  readonly keyPrefix?: KeyPrefix;
  readonly nonMatchValue?: NonMatchValue;
  readonly overwriteIfExists?: typeof Schema.Boolean.Type;
};

export const ParseToOCSF = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    source: Schema.optionalKey(Source),
    eventSource: EventSource,
    ocsfVersion: OCSFVersion,
    mappingVersion: Schema.optionalKey(MappingVersion),
  }).annotate({ identifier: "ParseToOCSF" }),
);

export type ParseToOCSF = {
  readonly source?: Source;
  readonly eventSource: EventSource;
  readonly ocsfVersion: OCSFVersion;
  readonly mappingVersion?: MappingVersion;
};

export const PatternToken = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    dynamicTokenPosition: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    isDynamic: Schema.optionalKey(Schema.Boolean),
    tokenString: Schema.optionalKey(TokenString),
    enumerations: Schema.optionalKey(Enumerations),
    inferredTokenName: Schema.optionalKey(InferredTokenName),
  }).annotate({ identifier: "PatternToken" }),
);

export type PatternToken = {
  readonly dynamicTokenPosition?: typeof Schema.Number.Type;
  readonly isDynamic?: typeof Schema.Boolean.Type;
  readonly tokenString?: TokenString;
  readonly enumerations?: Enumerations;
  readonly inferredTokenName?: InferredTokenName;
};

export const EntityKeyAttributes = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, EntityKeyAttributesValue).check(
    Schema.isMinProperties(2).annotate({
      expected: "a value with at least 2 entries",
    }),
    Schema.isMaxProperties(4).annotate({
      expected: "a value with at most 4 entries",
    }),
    Schema.isPropertyNames(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(32).annotate({
          expected: "a string with at most 32 code points",
        }),
      ),
    ).annotate({
      identifier: "EntityKeyAttributes",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type EntityKeyAttributes = Readonly<
  Record<typeof Schema.String.Type, EntityKeyAttributesValue>
>;

export const EntityAttributes = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, EntityAttributesValue).check(
    Schema.isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    Schema.isMaxProperties(10).annotate({
      expected: "a value with at most 10 entries",
    }),
    Schema.isPropertyNames(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      ),
    ).annotate({
      identifier: "EntityAttributes",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type EntityAttributes = Readonly<
  Record<typeof Schema.String.Type, EntityAttributesValue>
>;

export const Dimensions = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, DimensionsValue).check(
    Schema.isPropertyNames(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      ),
    ).annotate({
      identifier: "Dimensions",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Dimensions = Readonly<
  Record<typeof Schema.String.Type, DimensionsValue>
>;

export const AddKeyEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    key: Key,
    value: AddKeyValue,
    overwriteIfExists: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
  }).annotate({ identifier: "AddKeyEntry" }),
);

export type AddKeyEntry = {
  readonly key: Key;
  readonly value: AddKeyValue;
  readonly overwriteIfExists?: typeof Schema.Boolean.Type;
};

export const RenameKeyEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    key: Key,
    renameTo: RenameTo,
    overwriteIfExists: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
  }).annotate({ identifier: "RenameKeyEntry" }),
);

export type RenameKeyEntry = {
  readonly key: Key;
  readonly renameTo: RenameTo;
  readonly overwriteIfExists?: typeof Schema.Boolean.Type;
};

export const SplitStringEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    source: Source,
    delimiter: SplitStringDelimiter,
  }).annotate({ identifier: "SplitStringEntry" }),
);

export type SplitStringEntry = {
  readonly source: Source;
  readonly delimiter: SplitStringDelimiter;
};

export const SubstituteStringEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    source: Source,
    from: FromKey,
    to: ToKey,
  }).annotate({ identifier: "SubstituteStringEntry" }),
);

export type SubstituteStringEntry = {
  readonly source: Source;
  readonly from: FromKey;
  readonly to: ToKey;
};

export const TypeConverterEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    key: Key,
    type: Type,
  }).annotate({ identifier: "TypeConverterEntry" }),
);

export type TypeConverterEntry = {
  readonly key: Key;
  readonly type: Type;
};

export const OpenSearchResourceStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    status: Schema.optionalKey(OpenSearchResourceStatusType),
    statusMessage: Schema.optionalKey(IntegrationStatusMessage),
  }).annotate({ identifier: "OpenSearchResourceStatus" }),
);

export type OpenSearchResourceStatus = {
  readonly status?: OpenSearchResourceStatusType;
  readonly statusMessage?: IntegrationStatusMessage;
};

export const DescribeImportTasksResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      imports: Schema.optionalKey(Schema.Array(Import)),
      nextToken: Schema.optionalKey(NextToken),
    }),
);

export type DescribeImportTasksResponse = {
  readonly imports?: ReadonlyArray<Import>;
  readonly nextToken?: NextToken;
};

export const ListLogGroupsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    logGroups: Schema.optionalKey(Schema.Array(LogGroupSummary)),
    nextToken: Schema.optionalKey(NextToken),
  }),
);

export type ListLogGroupsResponse = {
  readonly logGroups?: ReadonlyArray<LogGroupSummary>;
  readonly nextToken?: NextToken;
};

export const DescribeLookupTablesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      lookupTables: Schema.optionalKey(Schema.Array(LookupTable)),
      nextToken: Schema.optionalKey(NextToken),
    }),
);

export type DescribeLookupTablesResponse = {
  readonly lookupTables?: ReadonlyArray<LookupTable>;
  readonly nextToken?: NextToken;
};

export const ExportTask = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    taskId: Schema.optionalKey(ExportTaskId),
    taskName: Schema.optionalKey(ExportTaskName),
    logGroupName: Schema.optionalKey(LogGroupName),
    from: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    to: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    destination: Schema.optionalKey(ExportDestinationBucket),
    destinationPrefix: Schema.optionalKey(Schema.String),
    status: Schema.optionalKey(ExportTaskStatus),
    executionInfo: Schema.optionalKey(ExportTaskExecutionInfo),
  }).annotate({ identifier: "ExportTask" }),
);

export type ExportTask = {
  readonly taskId?: ExportTaskId;
  readonly taskName?: ExportTaskName;
  readonly logGroupName?: LogGroupName;
  readonly from?: typeof Schema.Number.Type;
  readonly to?: typeof Schema.Number.Type;
  readonly destination?: ExportDestinationBucket;
  readonly destinationPrefix?: typeof Schema.String.Type;
  readonly status?: ExportTaskStatus;
  readonly executionInfo?: ExportTaskExecutionInfo;
};

export const ListIntegrationsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    integrationSummaries: Schema.optionalKey(Schema.Array(IntegrationSummary)),
  }),
);

export type ListIntegrationsResponse = {
  readonly integrationSummaries?: ReadonlyArray<IntegrationSummary>;
};

export const ListLogAnomalyDetectorsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      anomalyDetectors: Schema.optionalKey(Schema.Array(AnomalyDetector)),
      nextToken: Schema.optionalKey(NextToken),
    }),
);

export type ListLogAnomalyDetectorsResponse = {
  readonly anomalyDetectors?: ReadonlyArray<AnomalyDetector>;
  readonly nextToken?: NextToken;
};

export const DescribeAccountPoliciesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      accountPolicies: Schema.optionalKey(Schema.Array(AccountPolicy)),
      nextToken: Schema.optionalKey(NextToken),
    }),
);

export type DescribeAccountPoliciesResponse = {
  readonly accountPolicies?: ReadonlyArray<AccountPolicy>;
  readonly nextToken?: NextToken;
};

export const GetDeliveryDestinationPolicyResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      policy: Schema.optionalKey(Policy),
    }),
  );

export type GetDeliveryDestinationPolicyResponse = {
  readonly policy?: Policy;
};

export const PutDeliveryDestinationPolicyResponse =
  GetDeliveryDestinationPolicyResponse;

export type PutDeliveryDestinationPolicyResponse = {
  readonly policy?: Policy;
};

export const DescribeDestinationsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      destinations: Schema.optionalKey(Schema.Array(Destination)),
      nextToken: Schema.optionalKey(NextToken),
    }),
);

export type DescribeDestinationsResponse = {
  readonly destinations?: ReadonlyArray<Destination>;
  readonly nextToken?: NextToken;
};

export const PutDestinationResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    destination: Schema.optionalKey(Destination),
  }),
);

export type PutDestinationResponse = {
  readonly destination?: Destination;
};

export const DescribeResourcePoliciesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      resourcePolicies: Schema.optionalKey(Schema.Array(ResourcePolicy)),
      nextToken: Schema.optionalKey(NextToken),
    }),
  );

export type DescribeResourcePoliciesResponse = {
  readonly resourcePolicies?: ReadonlyArray<ResourcePolicy>;
  readonly nextToken?: NextToken;
};

export const PutResourcePolicyResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    resourcePolicy: Schema.optionalKey(ResourcePolicy),
    revisionId: Schema.optionalKey(ExpectedRevisionId),
  }),
);

export type PutResourcePolicyResponse = {
  readonly resourcePolicy?: ResourcePolicy;
  readonly revisionId?: ExpectedRevisionId;
};

export const DescribeLogStreamsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    logStreams: Schema.optionalKey(Schema.Array(LogStream)),
    nextToken: Schema.optionalKey(NextToken),
  }),
);

export type DescribeLogStreamsResponse = {
  readonly logStreams?: ReadonlyArray<LogStream>;
  readonly nextToken?: NextToken;
};

export const DescribeSubscriptionFiltersResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      subscriptionFilters: Schema.optionalKey(Schema.Array(SubscriptionFilter)),
      nextToken: Schema.optionalKey(NextToken),
    }),
  );

export type DescribeSubscriptionFiltersResponse = {
  readonly subscriptionFilters?: ReadonlyArray<SubscriptionFilter>;
  readonly nextToken?: NextToken;
};

export const FilterLogEventsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    events: Schema.optionalKey(Schema.Array(FilteredLogEvent)),
    searchedLogStreams: Schema.optionalKey(Schema.Array(SearchedLogStream)),
    nextToken: Schema.optionalKey(NextToken),
  }),
);

export type FilterLogEventsResponse = {
  readonly events?: ReadonlyArray<FilteredLogEvent>;
  readonly searchedLogStreams?: ReadonlyArray<SearchedLogStream>;
  readonly nextToken?: NextToken;
};

export const GetLogEventsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    events: Schema.optionalKey(Schema.Array(OutputLogEvent)),
    nextForwardToken: Schema.optionalKey(NextToken),
    nextBackwardToken: Schema.optionalKey(NextToken),
  }),
);

export type GetLogEventsResponse = {
  readonly events?: ReadonlyArray<OutputLogEvent>;
  readonly nextForwardToken?: NextToken;
  readonly nextBackwardToken?: NextToken;
};

export const LiveTailSessionUpdate = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    sessionMetadata: Schema.optionalKey(LiveTailSessionMetadata),
    sessionResults: Schema.optionalKey(Schema.Array(LiveTailSessionLogEvent)),
  }).annotate({ identifier: "LiveTailSessionUpdate" }),
);

export type LiveTailSessionUpdate = {
  readonly sessionMetadata?: LiveTailSessionMetadata;
  readonly sessionResults?: ReadonlyArray<LiveTailSessionLogEvent>;
};

export const UpdateDeliveryConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      id: DeliveryId,
      recordFields: Schema.optionalKey(
        Schema.Array(FieldHeader).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(128).annotate({
            expected: "a value with a length of at most 128",
          }),
        ),
      ),
      fieldDelimiter: Schema.optionalKey(FieldDelimiter),
      s3DeliveryConfiguration: Schema.optionalKey(S3DeliveryConfiguration),
    }),
  );

export type UpdateDeliveryConfigurationRequest = {
  readonly id: DeliveryId;
  readonly recordFields?: ReadonlyArray<FieldHeader>;
  readonly fieldDelimiter?: FieldDelimiter;
  readonly s3DeliveryConfiguration?: S3DeliveryConfiguration;
};

export const ConfigurationTemplateDeliveryConfigValues =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      recordFields: Schema.optionalKey(
        Schema.Array(FieldHeader).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(128).annotate({
            expected: "a value with a length of at most 128",
          }),
        ),
      ),
      fieldDelimiter: Schema.optionalKey(FieldDelimiter),
      s3DeliveryConfiguration: Schema.optionalKey(S3DeliveryConfiguration),
    }).annotate({ identifier: "ConfigurationTemplateDeliveryConfigValues" }),
  );

export type ConfigurationTemplateDeliveryConfigValues = {
  readonly recordFields?: ReadonlyArray<FieldHeader>;
  readonly fieldDelimiter?: FieldDelimiter;
  readonly s3DeliveryConfiguration?: S3DeliveryConfiguration;
};

export const CreateDeliveryRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    deliverySourceName: DeliverySourceName,
    deliveryDestinationArn: Schema.String,
    recordFields: Schema.optionalKey(
      Schema.Array(FieldHeader).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(128).annotate({
          expected: "a value with a length of at most 128",
        }),
      ),
    ),
    fieldDelimiter: Schema.optionalKey(FieldDelimiter),
    s3DeliveryConfiguration: Schema.optionalKey(S3DeliveryConfiguration),
    tags: Schema.optionalKey(Tags),
  }),
);

export type CreateDeliveryRequest = {
  readonly deliverySourceName: DeliverySourceName;
  readonly deliveryDestinationArn: typeof Schema.String.Type;
  readonly recordFields?: ReadonlyArray<FieldHeader>;
  readonly fieldDelimiter?: FieldDelimiter;
  readonly s3DeliveryConfiguration?: S3DeliveryConfiguration;
  readonly tags?: Tags;
};

export const CreateLogAnomalyDetectorRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      logGroupArnList: Schema.Array(LogGroupArn),
      detectorName: Schema.optionalKey(DetectorName),
      evaluationFrequency: Schema.optionalKey(EvaluationFrequency),
      filterPattern: Schema.optionalKey(FilterPattern),
      kmsKeyId: Schema.optionalKey(DetectorKmsKeyArn),
      anomalyVisibilityTime: Schema.optionalKey(
        Schema.Number.annotate({ format: "int64" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(7).annotate({
            expected: "a value greater than or equal to 7",
          }),
          Schema.isLessThanOrEqualTo(90).annotate({
            expected: "a value less than or equal to 90",
          }),
        ),
      ),
      tags: Schema.optionalKey(Tags),
    }),
);

export type CreateLogAnomalyDetectorRequest = {
  readonly logGroupArnList: ReadonlyArray<LogGroupArn>;
  readonly detectorName?: DetectorName;
  readonly evaluationFrequency?: EvaluationFrequency;
  readonly filterPattern?: FilterPattern;
  readonly kmsKeyId?: DetectorKmsKeyArn;
  readonly anomalyVisibilityTime?: typeof Schema.Number.Type;
  readonly tags?: Tags;
};

export const CreateLogGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    logGroupName: LogGroupName,
    kmsKeyId: Schema.optionalKey(KmsKeyId),
    tags: Schema.optionalKey(Tags),
    logGroupClass: Schema.optionalKey(LogGroupClass),
    deletionProtectionEnabled: Schema.optionalKey(Schema.Boolean),
  }),
);

export type CreateLogGroupRequest = {
  readonly logGroupName: LogGroupName;
  readonly kmsKeyId?: KmsKeyId;
  readonly tags?: Tags;
  readonly logGroupClass?: LogGroupClass;
  readonly deletionProtectionEnabled?: typeof Schema.Boolean.Type;
};

export const CreateLookupTableRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    lookupTableName: LookupTableName,
    description: Schema.optionalKey(LookupTableDescription),
    tableBody: Schema.optionalKey(TableBody),
    queryId: Schema.optionalKey(QueryId),
    kmsKeyId: Schema.optionalKey(KmsKeyId),
    tags: Schema.optionalKey(Tags),
  }),
);

export type CreateLookupTableRequest = {
  readonly lookupTableName: LookupTableName;
  readonly description?: LookupTableDescription;
  readonly tableBody?: TableBody;
  readonly queryId?: QueryId;
  readonly kmsKeyId?: KmsKeyId;
  readonly tags?: Tags;
};

export const ListTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      tags: Schema.optionalKey(Tags),
    }),
);

export type ListTagsForResourceResponse = {
  readonly tags?: Tags;
};

export const ListTagsLogGroupResponse = ListTagsForResourceResponse;

export type ListTagsLogGroupResponse = {
  readonly tags?: Tags;
};

export const PutDeliveryDestinationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      name: DeliveryDestinationName,
      outputFormat: Schema.optionalKey(OutputFormat),
      deliveryDestinationConfiguration: Schema.optionalKey(
        DeliveryDestinationConfiguration,
      ),
      deliveryDestinationType: Schema.optionalKey(DeliveryDestinationType),
      roleArn: Schema.optionalKey(Schema.String),
      tags: Schema.optionalKey(Tags),
    }),
);

export type PutDeliveryDestinationRequest = {
  readonly name: DeliveryDestinationName;
  readonly outputFormat?: OutputFormat;
  readonly deliveryDestinationConfiguration?: DeliveryDestinationConfiguration;
  readonly deliveryDestinationType?: DeliveryDestinationType;
  readonly roleArn?: typeof Schema.String.Type;
  readonly tags?: Tags;
};

export const PutDestinationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    destinationName: DestinationName,
    targetArn: TargetArn,
    roleArn: RoleArn,
    tags: Schema.optionalKey(Tags),
  }),
);

export type PutDestinationRequest = {
  readonly destinationName: DestinationName;
  readonly targetArn: TargetArn;
  readonly roleArn: RoleArn;
  readonly tags?: Tags;
};

export const TagLogGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    logGroupName: LogGroupName,
    tags: Tags,
  }),
);

export type TagLogGroupRequest = {
  readonly logGroupName: LogGroupName;
  readonly tags: Tags;
};

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    resourceArn: AmazonResourceName,
    tags: Tags,
  }),
);

export type TagResourceRequest = {
  readonly resourceArn: AmazonResourceName;
  readonly tags: Tags;
};

export const Delivery = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    id: Schema.optionalKey(DeliveryId),
    arn: Schema.optionalKey(Schema.String),
    deliverySourceName: Schema.optionalKey(DeliverySourceName),
    deliveryDestinationArn: Schema.optionalKey(Schema.String),
    deliveryDestinationType: Schema.optionalKey(DeliveryDestinationType),
    recordFields: Schema.optionalKey(
      Schema.Array(FieldHeader).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(128).annotate({
          expected: "a value with a length of at most 128",
        }),
      ),
    ),
    fieldDelimiter: Schema.optionalKey(FieldDelimiter),
    s3DeliveryConfiguration: Schema.optionalKey(S3DeliveryConfiguration),
    tags: Schema.optionalKey(Tags),
  }).annotate({ identifier: "Delivery" }),
);

export type Delivery = {
  readonly id?: DeliveryId;
  readonly arn?: typeof Schema.String.Type;
  readonly deliverySourceName?: DeliverySourceName;
  readonly deliveryDestinationArn?: typeof Schema.String.Type;
  readonly deliveryDestinationType?: DeliveryDestinationType;
  readonly recordFields?: ReadonlyArray<FieldHeader>;
  readonly fieldDelimiter?: FieldDelimiter;
  readonly s3DeliveryConfiguration?: S3DeliveryConfiguration;
  readonly tags?: Tags;
};

export const DeliveryDestination = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    name: Schema.optionalKey(DeliveryDestinationName),
    arn: Schema.optionalKey(Schema.String),
    deliveryDestinationType: Schema.optionalKey(DeliveryDestinationType),
    outputFormat: Schema.optionalKey(OutputFormat),
    deliveryDestinationConfiguration: Schema.optionalKey(
      DeliveryDestinationConfiguration,
    ),
    roleArn: Schema.optionalKey(Schema.String),
    tags: Schema.optionalKey(Tags),
  }).annotate({ identifier: "DeliveryDestination" }),
);

export type DeliveryDestination = {
  readonly name?: DeliveryDestinationName;
  readonly arn?: typeof Schema.String.Type;
  readonly deliveryDestinationType?: DeliveryDestinationType;
  readonly outputFormat?: OutputFormat;
  readonly deliveryDestinationConfiguration?: DeliveryDestinationConfiguration;
  readonly roleArn?: typeof Schema.String.Type;
  readonly tags?: Tags;
};

export const LookupTableConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    tableName: LookupTableName,
    roleArn: RoleArn,
    description: Schema.optionalKey(LookupTableDescription),
    kmsKeyId: Schema.optionalKey(KmsKeyId),
    tags: Schema.optionalKey(Tags),
  }).annotate({ identifier: "LookupTableConfiguration" }),
);

export type LookupTableConfiguration = {
  readonly tableName: LookupTableName;
  readonly roleArn: RoleArn;
  readonly description?: LookupTableDescription;
  readonly kmsKeyId?: KmsKeyId;
  readonly tags?: Tags;
};

export const DescribeFieldIndexesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      fieldIndexes: Schema.optionalKey(Schema.Array(FieldIndex)),
      nextToken: Schema.optionalKey(NextToken),
    }),
);

export type DescribeFieldIndexesResponse = {
  readonly fieldIndexes?: ReadonlyArray<FieldIndex>;
  readonly nextToken?: NextToken;
};

export const DescribeImportTaskBatchesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      importSourceArn: Schema.optionalKey(Schema.String),
      importId: Schema.optionalKey(ImportId),
      importBatches: Schema.optionalKey(Schema.Array(ImportBatch)),
      nextToken: Schema.optionalKey(NextToken),
    }),
  );

export type DescribeImportTaskBatchesResponse = {
  readonly importSourceArn?: typeof Schema.String.Type;
  readonly importId?: ImportId;
  readonly importBatches?: ReadonlyArray<ImportBatch>;
  readonly nextToken?: NextToken;
};

export const DescribeIndexPoliciesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      indexPolicies: Schema.optionalKey(Schema.Array(IndexPolicy)),
      nextToken: Schema.optionalKey(NextToken),
    }),
);

export type DescribeIndexPoliciesResponse = {
  readonly indexPolicies?: ReadonlyArray<IndexPolicy>;
  readonly nextToken?: NextToken;
};

export const PutIndexPolicyResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    indexPolicy: Schema.optionalKey(IndexPolicy),
  }),
);

export type PutIndexPolicyResponse = {
  readonly indexPolicy?: IndexPolicy;
};

export const DescribeLogGroupsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    logGroups: Schema.optionalKey(Schema.Array(LogGroup)),
    nextToken: Schema.optionalKey(NextToken),
  }),
);

export type DescribeLogGroupsResponse = {
  readonly logGroups?: ReadonlyArray<LogGroup>;
  readonly nextToken?: NextToken;
};

export const DescribeQueriesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    queries: Schema.optionalKey(Schema.Array(QueryInfo)),
    nextToken: Schema.optionalKey(NextToken),
  }),
);

export type DescribeQueriesResponse = {
  readonly queries?: ReadonlyArray<QueryInfo>;
  readonly nextToken?: NextToken;
};

export const GetLogFieldsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    logFields: Schema.optionalKey(Schema.Array(LogFieldsListItem)),
  }),
);

export type GetLogFieldsResponse = {
  readonly logFields?: ReadonlyArray<LogFieldsListItem>;
};

export const ListAggregateLogGroupSummariesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      aggregateLogGroupSummaries: Schema.optionalKey(
        Schema.Array(AggregateLogGroupSummary),
      ),
      nextToken: Schema.optionalKey(NextToken),
    }),
  );

export type ListAggregateLogGroupSummariesResponse = {
  readonly aggregateLogGroupSummaries?: ReadonlyArray<AggregateLogGroupSummary>;
  readonly nextToken?: NextToken;
};

export const ListLogGroupsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    logGroupNamePattern: Schema.optionalKey(LogGroupNameRegexPattern),
    logGroupClass: Schema.optionalKey(LogGroupClass),
    includeLinkedAccounts: Schema.optionalKey(Schema.Boolean),
    accountIdentifiers: Schema.optionalKey(
      Schema.Array(AccountId).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(20).annotate({
          expected: "a value with a length of at most 20",
        }),
      ),
    ),
    nextToken: Schema.optionalKey(NextToken),
    limit: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    dataSources: Schema.optionalKey(
      Schema.Array(DataSourceFilter).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
    ),
    fieldIndexNames: Schema.optionalKey(
      Schema.Array(FieldIndexName).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(20).annotate({
          expected: "a value with a length of at most 20",
        }),
      ),
    ),
    logGroupTags: Schema.optionalKey(
      Schema.Array(TagFilter).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
    ),
  }),
);

export type ListLogGroupsRequest = {
  readonly logGroupNamePattern?: LogGroupNameRegexPattern;
  readonly logGroupClass?: LogGroupClass;
  readonly includeLinkedAccounts?: typeof Schema.Boolean.Type;
  readonly accountIdentifiers?: ReadonlyArray<AccountId>;
  readonly nextToken?: NextToken;
  readonly limit?: typeof Schema.Number.Type;
  readonly dataSources?: ReadonlyArray<DataSourceFilter>;
  readonly fieldIndexNames?: ReadonlyArray<FieldIndexName>;
  readonly logGroupTags?: ReadonlyArray<TagFilter>;
};

export const ListSourcesForS3TableIntegrationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      sources: Schema.optionalKey(Schema.Array(S3TableIntegrationSource)),
      nextToken: Schema.optionalKey(NextToken),
    }),
  );

export type ListSourcesForS3TableIntegrationResponse = {
  readonly sources?: ReadonlyArray<S3TableIntegrationSource>;
  readonly nextToken?: NextToken;
};

export const ListSyslogConfigurationsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      syslogConfigurations: Schema.optionalKey(
        Schema.Array(SyslogConfiguration),
      ),
      nextToken: Schema.optionalKey(NextToken),
    }),
  );

export type ListSyslogConfigurationsResponse = {
  readonly syslogConfigurations?: ReadonlyArray<SyslogConfiguration>;
  readonly nextToken?: NextToken;
};

export const PutDeliverySourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    name: DeliverySourceName,
    resourceArn: Schema.String,
    logType: LogType,
    tags: Schema.optionalKey(Tags),
    deliverySourceConfiguration: Schema.optionalKey(
      DeliverySourceConfiguration,
    ),
  }),
);

export type PutDeliverySourceRequest = {
  readonly name: DeliverySourceName;
  readonly resourceArn: typeof Schema.String.Type;
  readonly logType: LogType;
  readonly tags?: Tags;
  readonly deliverySourceConfiguration?: DeliverySourceConfiguration;
};

export const DeliverySource = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    name: Schema.optionalKey(DeliverySourceName),
    arn: Schema.optionalKey(Schema.String),
    resourceArns: Schema.optionalKey(Schema.Array(Schema.String)),
    service: Schema.optionalKey(Service),
    logType: Schema.optionalKey(LogType),
    tags: Schema.optionalKey(Tags),
    deliverySourceConfiguration: Schema.optionalKey(
      DeliverySourceConfiguration,
    ),
    status: Schema.optionalKey(DeliverySourceStatus),
    statusReason: Schema.optionalKey(DeliverySourceStatusReason),
  }).annotate({ identifier: "DeliverySource" }),
);

export type DeliverySource = {
  readonly name?: DeliverySourceName;
  readonly arn?: typeof Schema.String.Type;
  readonly resourceArns?: ReadonlyArray<typeof Schema.String.Type>;
  readonly service?: Service;
  readonly logType?: LogType;
  readonly tags?: Tags;
  readonly deliverySourceConfiguration?: DeliverySourceConfiguration;
  readonly status?: DeliverySourceStatus;
  readonly statusReason?: DeliverySourceStatusReason;
};

export const PutIntegrationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    integrationName: IntegrationName,
    resourceConfig: ResourceConfig,
    integrationType: IntegrationType,
  }),
);

export type PutIntegrationRequest = {
  readonly integrationName: IntegrationName;
  readonly resourceConfig: ResourceConfig;
  readonly integrationType: IntegrationType;
};

export const PutLogEventsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    nextSequenceToken: Schema.optionalKey(SequenceToken),
    rejectedLogEventsInfo: Schema.optionalKey(RejectedLogEventsInfo),
    rejectedEntityInfo: Schema.optionalKey(RejectedEntityInfo),
  }),
);

export type PutLogEventsResponse = {
  readonly nextSequenceToken?: SequenceToken;
  readonly rejectedLogEventsInfo?: RejectedLogEventsInfo;
  readonly rejectedEntityInfo?: RejectedEntityInfo;
};

export const PutQueryDefinitionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    queryLanguage: Schema.optionalKey(QueryLanguage),
    name: QueryDefinitionName,
    queryDefinitionId: Schema.optionalKey(QueryId),
    logGroupNames: Schema.optionalKey(Schema.Array(LogGroupName)),
    queryString: QueryDefinitionString,
    clientToken: Schema.optionalKey(ClientToken),
    parameters: Schema.optionalKey(
      Schema.Array(QueryParameter).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(20).annotate({
          expected: "a value with a length of at most 20",
        }),
      ),
    ),
  }),
);

export type PutQueryDefinitionRequest = {
  readonly queryLanguage?: QueryLanguage;
  readonly name: QueryDefinitionName;
  readonly queryDefinitionId?: QueryId;
  readonly logGroupNames?: ReadonlyArray<LogGroupName>;
  readonly queryString: QueryDefinitionString;
  readonly clientToken?: ClientToken;
  readonly parameters?: ReadonlyArray<QueryParameter>;
};

export const QueryDefinition = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    queryLanguage: Schema.optionalKey(QueryLanguage),
    queryDefinitionId: Schema.optionalKey(QueryId),
    name: Schema.optionalKey(QueryDefinitionName),
    queryString: Schema.optionalKey(QueryDefinitionString),
    lastModified: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    logGroupNames: Schema.optionalKey(Schema.Array(LogGroupName)),
    parameters: Schema.optionalKey(
      Schema.Array(QueryParameter).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(20).annotate({
          expected: "a value with a length of at most 20",
        }),
      ),
    ),
  }).annotate({ identifier: "QueryDefinition" }),
);

export type QueryDefinition = {
  readonly queryLanguage?: QueryLanguage;
  readonly queryDefinitionId?: QueryId;
  readonly name?: QueryDefinitionName;
  readonly queryString?: QueryDefinitionString;
  readonly lastModified?: typeof Schema.Number.Type;
  readonly logGroupNames?: ReadonlyArray<LogGroupName>;
  readonly parameters?: ReadonlyArray<QueryParameter>;
};

export const MalformedQueryException = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    queryCompileError: Schema.optionalKey(QueryCompileError),
    message: Schema.optionalKey(Schema.String),
  }),
);

export type MalformedQueryException = {
  readonly queryCompileError?: QueryCompileError;
  readonly message?: typeof Schema.String.Type;
};

export const TestMetricFilterResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    matches: Schema.optionalKey(Schema.Array(MetricFilterMatchRecord)),
  }),
);

export type TestMetricFilterResponse = {
  readonly matches?: ReadonlyArray<MetricFilterMatchRecord>;
};

export const TestTransformerResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    transformedLogs: Schema.optionalKey(Schema.Array(TransformedLogRecord)),
  }),
);

export type TestTransformerResponse = {
  readonly transformedLogs?: ReadonlyArray<TransformedLogRecord>;
};

export const UpdateAnomalyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    anomalyId: Schema.optionalKey(AnomalyId),
    patternId: Schema.optionalKey(PatternId),
    anomalyDetectorArn: AnomalyDetectorArn,
    suppressionType: Schema.optionalKey(SuppressionType),
    suppressionPeriod: Schema.optionalKey(SuppressionPeriod),
    baseline: Schema.optionalKey(Schema.Boolean),
  }),
);

export type UpdateAnomalyRequest = {
  readonly anomalyId?: AnomalyId;
  readonly patternId?: PatternId;
  readonly anomalyDetectorArn: AnomalyDetectorArn;
  readonly suppressionType?: SuppressionType;
  readonly suppressionPeriod?: SuppressionPeriod;
  readonly baseline?: typeof Schema.Boolean.Type;
};

export const DryRunResult = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    totalMatchedLogGroups: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    increasedRetentionLogGroupCount: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    decreasedRetentionLogGroupCount: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    unchangedRetentionLogGroupCount: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    failedAnalysisCount: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    topLogGroupsImpacted: Schema.optionalKey(Schema.Array(LogGroupImpact)),
  }).annotate({ identifier: "DryRunResult" }),
);

export type DryRunResult = {
  readonly totalMatchedLogGroups?: typeof Schema.Number.Type;
  readonly increasedRetentionLogGroupCount?: typeof Schema.Number.Type;
  readonly decreasedRetentionLogGroupCount?: typeof Schema.Number.Type;
  readonly unchangedRetentionLogGroupCount?: typeof Schema.Number.Type;
  readonly failedAnalysisCount?: typeof Schema.Number.Type;
  readonly topLogGroupsImpacted?: ReadonlyArray<LogGroupImpact>;
};

export const TriggerHistoryRecord = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    queryId: Schema.optionalKey(QueryId),
    executionStatus: Schema.optionalKey(ExecutionStatus),
    triggeredTimestamp: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    errorMessage: Schema.optionalKey(Schema.String),
    destinations: Schema.optionalKey(Schema.Array(ScheduledQueryDestination)),
  }).annotate({ identifier: "TriggerHistoryRecord" }),
);

export type TriggerHistoryRecord = {
  readonly queryId?: QueryId;
  readonly executionStatus?: ExecutionStatus;
  readonly triggeredTimestamp?: typeof Schema.Number.Type;
  readonly errorMessage?: typeof Schema.String.Type;
  readonly destinations?: ReadonlyArray<ScheduledQueryDestination>;
};

export const CopyValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    entries: Schema.Array(CopyValueEntry).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(5).annotate({
        expected: "a value with a length of at most 5",
      }),
    ),
  }).annotate({ identifier: "CopyValue" }),
);

export type CopyValue = {
  readonly entries: ReadonlyArray<CopyValueEntry>;
};

export const MoveKeys = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    entries: Schema.Array(MoveKeyEntry).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(5).annotate({
        expected: "a value with a length of at most 5",
      }),
    ),
  }).annotate({ identifier: "MoveKeys" }),
);

export type MoveKeys = {
  readonly entries: ReadonlyArray<MoveKeyEntry>;
};

export const Anomaly = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    anomalyId: AnomalyId,
    patternId: PatternId,
    anomalyDetectorArn: AnomalyDetectorArn,
    patternString: PatternString,
    patternRegex: Schema.optionalKey(PatternRegex),
    priority: Schema.optionalKey(Priority),
    firstSeen: Schema.Number.annotate({ format: "int64", default: 0 }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    lastSeen: Schema.Number.annotate({ format: "int64", default: 0 }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    description: Description,
    active: Schema.Boolean,
    state: State,
    histogram: Histogram,
    logSamples: Schema.Array(LogEvent),
    patternTokens: Schema.Array(PatternToken),
    logGroupArnList: Schema.Array(LogGroupArn),
    suppressed: Schema.optionalKey(Schema.Boolean),
    suppressedDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    suppressedUntil: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    isPatternLevelSuppression: Schema.optionalKey(Schema.Boolean),
  }).annotate({ identifier: "Anomaly" }),
);

export type Anomaly = {
  readonly anomalyId: AnomalyId;
  readonly patternId: PatternId;
  readonly anomalyDetectorArn: AnomalyDetectorArn;
  readonly patternString: PatternString;
  readonly patternRegex?: PatternRegex;
  readonly priority?: Priority;
  readonly firstSeen: typeof Schema.Number.Type;
  readonly lastSeen: typeof Schema.Number.Type;
  readonly description: Description;
  readonly active: typeof Schema.Boolean.Type;
  readonly state: State;
  readonly histogram: Histogram;
  readonly logSamples: ReadonlyArray<LogEvent>;
  readonly patternTokens: ReadonlyArray<PatternToken>;
  readonly logGroupArnList: ReadonlyArray<LogGroupArn>;
  readonly suppressed?: typeof Schema.Boolean.Type;
  readonly suppressedDate?: typeof Schema.Number.Type;
  readonly suppressedUntil?: typeof Schema.Number.Type;
  readonly isPatternLevelSuppression?: typeof Schema.Boolean.Type;
};

export const Entity = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    keyAttributes: Schema.optionalKey(EntityKeyAttributes),
    attributes: Schema.optionalKey(EntityAttributes),
  }).annotate({ identifier: "Entity" }),
);

export type Entity = {
  readonly keyAttributes?: EntityKeyAttributes;
  readonly attributes?: EntityAttributes;
};

export const MetricTransformation = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    metricName: MetricName,
    metricNamespace: MetricNamespace,
    metricValue: MetricValue,
    defaultValue: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    dimensions: Schema.optionalKey(Dimensions),
    unit: Schema.optionalKey(StandardUnit),
  }).annotate({ identifier: "MetricTransformation" }),
);

export type MetricTransformation = {
  readonly metricName: MetricName;
  readonly metricNamespace: MetricNamespace;
  readonly metricValue: MetricValue;
  readonly defaultValue?: typeof Schema.Number.Type;
  readonly dimensions?: Dimensions;
  readonly unit?: StandardUnit;
};

export const AddKeys = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    entries: Schema.Array(AddKeyEntry).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(5).annotate({
        expected: "a value with a length of at most 5",
      }),
    ),
  }).annotate({ identifier: "AddKeys" }),
);

export type AddKeys = {
  readonly entries: ReadonlyArray<AddKeyEntry>;
};

export const RenameKeys = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    entries: Schema.Array(RenameKeyEntry).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(5).annotate({
        expected: "a value with a length of at most 5",
      }),
    ),
  }).annotate({ identifier: "RenameKeys" }),
);

export type RenameKeys = {
  readonly entries: ReadonlyArray<RenameKeyEntry>;
};

export const SplitString = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    entries: Schema.Array(SplitStringEntry).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(10).annotate({
        expected: "a value with a length of at most 10",
      }),
    ),
  }).annotate({ identifier: "SplitString" }),
);

export type SplitString = {
  readonly entries: ReadonlyArray<SplitStringEntry>;
};

export const SubstituteString = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    entries: Schema.Array(SubstituteStringEntry).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(10).annotate({
        expected: "a value with a length of at most 10",
      }),
    ),
  }).annotate({ identifier: "SubstituteString" }),
);

export type SubstituteString = {
  readonly entries: ReadonlyArray<SubstituteStringEntry>;
};

export const TypeConverter = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    entries: Schema.Array(TypeConverterEntry).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(5).annotate({
        expected: "a value with a length of at most 5",
      }),
    ),
  }).annotate({ identifier: "TypeConverter" }),
);

export type TypeConverter = {
  readonly entries: ReadonlyArray<TypeConverterEntry>;
};

export const OpenSearchDataSource = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    dataSourceName: Schema.optionalKey(OpenSearchDataSourceName),
    status: Schema.optionalKey(OpenSearchResourceStatus),
  }).annotate({ identifier: "OpenSearchDataSource" }),
);

export type OpenSearchDataSource = {
  readonly dataSourceName?: OpenSearchDataSourceName;
  readonly status?: OpenSearchResourceStatus;
};

export const OpenSearchApplication = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    applicationEndpoint: Schema.optionalKey(OpenSearchApplicationEndpoint),
    applicationArn: Schema.optionalKey(Schema.String),
    applicationId: Schema.optionalKey(OpenSearchApplicationId),
    status: Schema.optionalKey(OpenSearchResourceStatus),
  }).annotate({ identifier: "OpenSearchApplication" }),
);

export type OpenSearchApplication = {
  readonly applicationEndpoint?: OpenSearchApplicationEndpoint;
  readonly applicationArn?: typeof Schema.String.Type;
  readonly applicationId?: OpenSearchApplicationId;
  readonly status?: OpenSearchResourceStatus;
};

export const OpenSearchCollection = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    collectionEndpoint: Schema.optionalKey(OpenSearchCollectionEndpoint),
    collectionArn: Schema.optionalKey(Schema.String),
    status: Schema.optionalKey(OpenSearchResourceStatus),
  }).annotate({ identifier: "OpenSearchCollection" }),
);

export type OpenSearchCollection = {
  readonly collectionEndpoint?: OpenSearchCollectionEndpoint;
  readonly collectionArn?: typeof Schema.String.Type;
  readonly status?: OpenSearchResourceStatus;
};

export const OpenSearchWorkspace = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    workspaceId: Schema.optionalKey(OpenSearchWorkspaceId),
    status: Schema.optionalKey(OpenSearchResourceStatus),
  }).annotate({ identifier: "OpenSearchWorkspace" }),
);

export type OpenSearchWorkspace = {
  readonly workspaceId?: OpenSearchWorkspaceId;
  readonly status?: OpenSearchResourceStatus;
};

export const OpenSearchEncryptionPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    policyName: Schema.optionalKey(OpenSearchPolicyName),
    status: Schema.optionalKey(OpenSearchResourceStatus),
  }).annotate({ identifier: "OpenSearchEncryptionPolicy" }),
);

export type OpenSearchEncryptionPolicy = {
  readonly policyName?: OpenSearchPolicyName;
  readonly status?: OpenSearchResourceStatus;
};

export const OpenSearchNetworkPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    policyName: Schema.optionalKey(OpenSearchPolicyName),
    status: Schema.optionalKey(OpenSearchResourceStatus),
  }).annotate({ identifier: "OpenSearchNetworkPolicy" }),
);

export type OpenSearchNetworkPolicy = {
  readonly policyName?: OpenSearchPolicyName;
  readonly status?: OpenSearchResourceStatus;
};

export const OpenSearchDataAccessPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    policyName: Schema.optionalKey(OpenSearchPolicyName),
    status: Schema.optionalKey(OpenSearchResourceStatus),
  }).annotate({ identifier: "OpenSearchDataAccessPolicy" }),
);

export type OpenSearchDataAccessPolicy = {
  readonly policyName?: OpenSearchPolicyName;
  readonly status?: OpenSearchResourceStatus;
};

export const OpenSearchLifecyclePolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    policyName: Schema.optionalKey(OpenSearchPolicyName),
    status: Schema.optionalKey(OpenSearchResourceStatus),
  }).annotate({ identifier: "OpenSearchLifecyclePolicy" }),
);

export type OpenSearchLifecyclePolicy = {
  readonly policyName?: OpenSearchPolicyName;
  readonly status?: OpenSearchResourceStatus;
};

export const DescribeExportTasksResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      exportTasks: Schema.optionalKey(Schema.Array(ExportTask)),
      nextToken: Schema.optionalKey(NextToken),
    }),
);

export type DescribeExportTasksResponse = {
  readonly exportTasks?: ReadonlyArray<ExportTask>;
  readonly nextToken?: NextToken;
};

export const ConfigurationTemplate = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    service: Schema.optionalKey(Service),
    logType: Schema.optionalKey(LogType),
    resourceType: Schema.optionalKey(ResourceType),
    deliveryDestinationType: Schema.optionalKey(DeliveryDestinationType),
    defaultDeliveryConfigValues: Schema.optionalKey(
      ConfigurationTemplateDeliveryConfigValues,
    ),
    allowedFields: Schema.optionalKey(Schema.Array(RecordField)),
    allowedOutputFormats: Schema.optionalKey(Schema.Array(OutputFormat)),
    allowedActionForAllowVendedLogsDeliveryForResource: Schema.optionalKey(
      Schema.String,
    ),
    allowedFieldDelimiters: Schema.optionalKey(Schema.Array(FieldDelimiter)),
    allowedSuffixPathFields: Schema.optionalKey(
      Schema.Array(FieldHeader).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(128).annotate({
          expected: "a value with a length of at most 128",
        }),
      ),
    ),
    deliverySourceConfiguration: Schema.optionalKey(
      Schema.Array(DeliverySourceConfigurationSchema),
    ),
    s3TablesIntegration: Schema.optionalKey(S3TablesIntegration),
  }).annotate({ identifier: "ConfigurationTemplate" }),
);

export type ConfigurationTemplate = {
  readonly service?: Service;
  readonly logType?: LogType;
  readonly resourceType?: ResourceType;
  readonly deliveryDestinationType?: DeliveryDestinationType;
  readonly defaultDeliveryConfigValues?: ConfigurationTemplateDeliveryConfigValues;
  readonly allowedFields?: ReadonlyArray<RecordField>;
  readonly allowedOutputFormats?: ReadonlyArray<OutputFormat>;
  readonly allowedActionForAllowVendedLogsDeliveryForResource?: typeof Schema.String.Type;
  readonly allowedFieldDelimiters?: ReadonlyArray<FieldDelimiter>;
  readonly allowedSuffixPathFields?: ReadonlyArray<FieldHeader>;
  readonly deliverySourceConfiguration?: ReadonlyArray<DeliverySourceConfigurationSchema>;
  readonly s3TablesIntegration?: S3TablesIntegration;
};

export const CreateDeliveryResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    delivery: Schema.optionalKey(Delivery),
  }),
);

export type CreateDeliveryResponse = {
  readonly delivery?: Delivery;
};

export const DescribeDeliveriesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    deliveries: Schema.optionalKey(Schema.Array(Delivery)),
    nextToken: Schema.optionalKey(NextToken),
  }),
);

export type DescribeDeliveriesResponse = {
  readonly deliveries?: ReadonlyArray<Delivery>;
  readonly nextToken?: NextToken;
};

export const GetDeliveryResponse = CreateDeliveryResponse;

export type GetDeliveryResponse = {
  readonly delivery?: Delivery;
};

export const DescribeDeliveryDestinationsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      deliveryDestinations: Schema.optionalKey(
        Schema.Array(DeliveryDestination),
      ),
      nextToken: Schema.optionalKey(NextToken),
    }),
  );

export type DescribeDeliveryDestinationsResponse = {
  readonly deliveryDestinations?: ReadonlyArray<DeliveryDestination>;
  readonly nextToken?: NextToken;
};

export const GetDeliveryDestinationResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      deliveryDestination: Schema.optionalKey(DeliveryDestination),
    }),
);

export type GetDeliveryDestinationResponse = {
  readonly deliveryDestination?: DeliveryDestination;
};

export const PutDeliveryDestinationResponse = GetDeliveryDestinationResponse;

export type PutDeliveryDestinationResponse = {
  readonly deliveryDestination?: DeliveryDestination;
};

export const DestinationConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    s3Configuration: Schema.optionalKey(S3Configuration),
    lookupTableConfiguration: Schema.optionalKey(LookupTableConfiguration),
  }).annotate({ identifier: "DestinationConfiguration" }),
);

export type DestinationConfiguration = {
  readonly s3Configuration?: S3Configuration;
  readonly lookupTableConfiguration?: LookupTableConfiguration;
};

export const DescribeDeliverySourcesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      deliverySources: Schema.optionalKey(Schema.Array(DeliverySource)),
      nextToken: Schema.optionalKey(NextToken),
    }),
);

export type DescribeDeliverySourcesResponse = {
  readonly deliverySources?: ReadonlyArray<DeliverySource>;
  readonly nextToken?: NextToken;
};

export const GetDeliverySourceResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    deliverySource: Schema.optionalKey(DeliverySource),
  }),
);

export type GetDeliverySourceResponse = {
  readonly deliverySource?: DeliverySource;
};

export const PutDeliverySourceResponse = GetDeliverySourceResponse;

export type PutDeliverySourceResponse = {
  readonly deliverySource?: DeliverySource;
};

export const DescribeQueryDefinitionsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      queryDefinitions: Schema.optionalKey(Schema.Array(QueryDefinition)),
      nextToken: Schema.optionalKey(NextToken),
    }),
  );

export type DescribeQueryDefinitionsResponse = {
  readonly queryDefinitions?: ReadonlyArray<QueryDefinition>;
  readonly nextToken?: NextToken;
};

export const DeleteAccountPolicyResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      dryRunResult: Schema.optionalKey(DryRunResult),
    }),
);

export type DeleteAccountPolicyResponse = {
  readonly dryRunResult?: DryRunResult;
};

export const PutAccountPolicyResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    accountPolicy: Schema.optionalKey(AccountPolicy),
    dryRunResult: Schema.optionalKey(DryRunResult),
  }),
);

export type PutAccountPolicyResponse = {
  readonly accountPolicy?: AccountPolicy;
  readonly dryRunResult?: DryRunResult;
};

export const GetScheduledQueryHistoryResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      name: Schema.optionalKey(ScheduledQueryName),
      scheduledQueryArn: Schema.optionalKey(Schema.String),
      triggerHistory: Schema.optionalKey(Schema.Array(TriggerHistoryRecord)),
      nextToken: Schema.optionalKey(NextToken),
    }),
  );

export type GetScheduledQueryHistoryResponse = {
  readonly name?: ScheduledQueryName;
  readonly scheduledQueryArn?: typeof Schema.String.Type;
  readonly triggerHistory?: ReadonlyArray<TriggerHistoryRecord>;
  readonly nextToken?: NextToken;
};

export const ListAnomaliesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    anomalies: Schema.optionalKey(Schema.Array(Anomaly)),
    nextToken: Schema.optionalKey(NextToken),
  }),
);

export type ListAnomaliesResponse = {
  readonly anomalies?: ReadonlyArray<Anomaly>;
  readonly nextToken?: NextToken;
};

export const PutLogEventsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    logGroupName: LogGroupName,
    logStreamName: LogStreamName,
    logEvents: Schema.Array(InputLogEvent).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(10000).annotate({
        expected: "a value with a length of at most 10000",
      }),
    ),
    sequenceToken: Schema.optionalKey(SequenceToken),
    entity: Schema.optionalKey(Entity),
  }),
);

export type PutLogEventsRequest = {
  readonly logGroupName: LogGroupName;
  readonly logStreamName: LogStreamName;
  readonly logEvents: ReadonlyArray<InputLogEvent>;
  readonly sequenceToken?: SequenceToken;
  readonly entity?: Entity;
};

export const PutMetricFilterRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    logGroupName: LogGroupName,
    filterName: FilterName,
    filterPattern: FilterPattern,
    metricTransformations: Schema.Array(MetricTransformation).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(1).annotate({
        expected: "a value with a length of at most 1",
      }),
    ),
    applyOnTransformedLogs: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    fieldSelectionCriteria: Schema.optionalKey(FieldSelectionCriteria),
    emitSystemFieldDimensions: Schema.optionalKey(Schema.Array(Schema.String)),
  }),
);

export type PutMetricFilterRequest = {
  readonly logGroupName: LogGroupName;
  readonly filterName: FilterName;
  readonly filterPattern: FilterPattern;
  readonly metricTransformations: ReadonlyArray<MetricTransformation>;
  readonly applyOnTransformedLogs?: typeof Schema.Boolean.Type;
  readonly fieldSelectionCriteria?: FieldSelectionCriteria;
  readonly emitSystemFieldDimensions?: ReadonlyArray<typeof Schema.String.Type>;
};

export const MetricFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    filterName: Schema.optionalKey(FilterName),
    filterPattern: Schema.optionalKey(FilterPattern),
    metricTransformations: Schema.optionalKey(
      Schema.Array(MetricTransformation).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
    ),
    creationTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    logGroupName: Schema.optionalKey(LogGroupName),
    applyOnTransformedLogs: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    fieldSelectionCriteria: Schema.optionalKey(FieldSelectionCriteria),
    emitSystemFieldDimensions: Schema.optionalKey(Schema.Array(Schema.String)),
  }).annotate({ identifier: "MetricFilter" }),
);

export type MetricFilter = {
  readonly filterName?: FilterName;
  readonly filterPattern?: FilterPattern;
  readonly metricTransformations?: ReadonlyArray<MetricTransformation>;
  readonly creationTime?: typeof Schema.Number.Type;
  readonly logGroupName?: LogGroupName;
  readonly applyOnTransformedLogs?: typeof Schema.Boolean.Type;
  readonly fieldSelectionCriteria?: FieldSelectionCriteria;
  readonly emitSystemFieldDimensions?: ReadonlyArray<typeof Schema.String.Type>;
};

export const Processor = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    addKeys: Schema.optionalKey(AddKeys),
    copyValue: Schema.optionalKey(CopyValue),
    csv: Schema.optionalKey(CSV),
    dateTimeConverter: Schema.optionalKey(DateTimeConverter),
    deleteKeys: Schema.optionalKey(DeleteKeys),
    grok: Schema.optionalKey(Grok),
    listToMap: Schema.optionalKey(ListToMap),
    lowerCaseString: Schema.optionalKey(LowerCaseString),
    moveKeys: Schema.optionalKey(MoveKeys),
    parseCloudfront: Schema.optionalKey(ParseCloudfront),
    parseJSON: Schema.optionalKey(ParseJSON),
    parseKeyValue: Schema.optionalKey(ParseKeyValue),
    parseRoute53: Schema.optionalKey(ParseRoute53),
    parseToOCSF: Schema.optionalKey(ParseToOCSF),
    parsePostgres: Schema.optionalKey(ParsePostgres),
    parseVPC: Schema.optionalKey(ParseVPC),
    parseWAF: Schema.optionalKey(ParseWAF),
    renameKeys: Schema.optionalKey(RenameKeys),
    splitString: Schema.optionalKey(SplitString),
    substituteString: Schema.optionalKey(SubstituteString),
    trimString: Schema.optionalKey(TrimString),
    typeConverter: Schema.optionalKey(TypeConverter),
    upperCaseString: Schema.optionalKey(UpperCaseString),
  }).annotate({ identifier: "Processor" }),
);

export type Processor = {
  readonly addKeys?: AddKeys;
  readonly copyValue?: CopyValue;
  readonly csv?: CSV;
  readonly dateTimeConverter?: DateTimeConverter;
  readonly deleteKeys?: DeleteKeys;
  readonly grok?: Grok;
  readonly listToMap?: ListToMap;
  readonly lowerCaseString?: LowerCaseString;
  readonly moveKeys?: MoveKeys;
  readonly parseCloudfront?: ParseCloudfront;
  readonly parseJSON?: ParseJSON;
  readonly parseKeyValue?: ParseKeyValue;
  readonly parseRoute53?: ParseRoute53;
  readonly parseToOCSF?: ParseToOCSF;
  readonly parsePostgres?: ParsePostgres;
  readonly parseVPC?: ParseVPC;
  readonly parseWAF?: ParseWAF;
  readonly renameKeys?: RenameKeys;
  readonly splitString?: SplitString;
  readonly substituteString?: SubstituteString;
  readonly trimString?: TrimString;
  readonly typeConverter?: TypeConverter;
  readonly upperCaseString?: UpperCaseString;
};

export const OpenSearchIntegrationDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      dataSource: Schema.optionalKey(OpenSearchDataSource),
      application: Schema.optionalKey(OpenSearchApplication),
      collection: Schema.optionalKey(OpenSearchCollection),
      workspace: Schema.optionalKey(OpenSearchWorkspace),
      encryptionPolicy: Schema.optionalKey(OpenSearchEncryptionPolicy),
      networkPolicy: Schema.optionalKey(OpenSearchNetworkPolicy),
      accessPolicy: Schema.optionalKey(OpenSearchDataAccessPolicy),
      lifecyclePolicy: Schema.optionalKey(OpenSearchLifecyclePolicy),
    }).annotate({ identifier: "OpenSearchIntegrationDetails" }),
);

export type OpenSearchIntegrationDetails = {
  readonly dataSource?: OpenSearchDataSource;
  readonly application?: OpenSearchApplication;
  readonly collection?: OpenSearchCollection;
  readonly workspace?: OpenSearchWorkspace;
  readonly encryptionPolicy?: OpenSearchEncryptionPolicy;
  readonly networkPolicy?: OpenSearchNetworkPolicy;
  readonly accessPolicy?: OpenSearchDataAccessPolicy;
  readonly lifecyclePolicy?: OpenSearchLifecyclePolicy;
};

export const DescribeConfigurationTemplatesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      configurationTemplates: Schema.optionalKey(
        Schema.Array(ConfigurationTemplate),
      ),
      nextToken: Schema.optionalKey(NextToken),
    }),
  );

export type DescribeConfigurationTemplatesResponse = {
  readonly configurationTemplates?: ReadonlyArray<ConfigurationTemplate>;
  readonly nextToken?: NextToken;
};

export const CreateScheduledQueryRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      name: ScheduledQueryName,
      description: Schema.optionalKey(ScheduledQueryDescription),
      queryLanguage: QueryLanguage,
      queryString: QueryString,
      logGroupIdentifiers: Schema.optionalKey(
        Schema.Array(LogGroupIdentifier).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
      ),
      scheduleExpression: ScheduleExpression,
      timezone: Schema.optionalKey(ScheduleTimezone),
      startTimeOffset: Schema.optionalKey(
        Schema.Number.annotate({ format: "int64" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      endTimeOffset: Schema.optionalKey(
        Schema.Number.annotate({ format: "int64" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      destinationConfiguration: Schema.optionalKey(DestinationConfiguration),
      scheduleStartTime: Schema.optionalKey(
        Schema.Number.annotate({ format: "int64" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      scheduleEndTime: Schema.optionalKey(
        Schema.Number.annotate({ format: "int64" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      executionRoleArn: RoleArn,
      state: Schema.optionalKey(ScheduledQueryState),
      tags: Schema.optionalKey(Tags),
    }),
);

export type CreateScheduledQueryRequest = {
  readonly name: ScheduledQueryName;
  readonly description?: ScheduledQueryDescription;
  readonly queryLanguage: QueryLanguage;
  readonly queryString: QueryString;
  readonly logGroupIdentifiers?: ReadonlyArray<LogGroupIdentifier>;
  readonly scheduleExpression: ScheduleExpression;
  readonly timezone?: ScheduleTimezone;
  readonly startTimeOffset?: typeof Schema.Number.Type;
  readonly endTimeOffset?: typeof Schema.Number.Type;
  readonly destinationConfiguration?: DestinationConfiguration;
  readonly scheduleStartTime?: typeof Schema.Number.Type;
  readonly scheduleEndTime?: typeof Schema.Number.Type;
  readonly executionRoleArn: RoleArn;
  readonly state?: ScheduledQueryState;
  readonly tags?: Tags;
};

export const GetScheduledQueryResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    scheduledQueryArn: Schema.optionalKey(Schema.String),
    name: Schema.optionalKey(ScheduledQueryName),
    description: Schema.optionalKey(ScheduledQueryDescription),
    queryLanguage: Schema.optionalKey(QueryLanguage),
    queryString: Schema.optionalKey(QueryString),
    logGroupIdentifiers: Schema.optionalKey(
      Schema.Array(LogGroupIdentifier).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    ),
    scheduleExpression: Schema.optionalKey(ScheduleExpression),
    timezone: Schema.optionalKey(ScheduleTimezone),
    startTimeOffset: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    endTimeOffset: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    destinationConfiguration: Schema.optionalKey(DestinationConfiguration),
    state: Schema.optionalKey(ScheduledQueryState),
    scheduleType: Schema.optionalKey(ScheduleType),
    lastTriggeredTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    lastExecutionStatus: Schema.optionalKey(ExecutionStatus),
    scheduleStartTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    scheduleEndTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    executionRoleArn: Schema.optionalKey(RoleArn),
    creationTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    lastUpdatedTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }),
);

export type GetScheduledQueryResponse = {
  readonly scheduledQueryArn?: typeof Schema.String.Type;
  readonly name?: ScheduledQueryName;
  readonly description?: ScheduledQueryDescription;
  readonly queryLanguage?: QueryLanguage;
  readonly queryString?: QueryString;
  readonly logGroupIdentifiers?: ReadonlyArray<LogGroupIdentifier>;
  readonly scheduleExpression?: ScheduleExpression;
  readonly timezone?: ScheduleTimezone;
  readonly startTimeOffset?: typeof Schema.Number.Type;
  readonly endTimeOffset?: typeof Schema.Number.Type;
  readonly destinationConfiguration?: DestinationConfiguration;
  readonly state?: ScheduledQueryState;
  readonly scheduleType?: ScheduleType;
  readonly lastTriggeredTime?: typeof Schema.Number.Type;
  readonly lastExecutionStatus?: ExecutionStatus;
  readonly scheduleStartTime?: typeof Schema.Number.Type;
  readonly scheduleEndTime?: typeof Schema.Number.Type;
  readonly executionRoleArn?: RoleArn;
  readonly creationTime?: typeof Schema.Number.Type;
  readonly lastUpdatedTime?: typeof Schema.Number.Type;
};

export const UpdateScheduledQueryRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      identifier: ScheduledQueryIdentifier,
      description: Schema.optionalKey(ScheduledQueryDescription),
      queryLanguage: QueryLanguage,
      queryString: QueryString,
      logGroupIdentifiers: Schema.optionalKey(
        Schema.Array(LogGroupIdentifier).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
      ),
      scheduleExpression: ScheduleExpression,
      timezone: Schema.optionalKey(ScheduleTimezone),
      startTimeOffset: Schema.optionalKey(
        Schema.Number.annotate({ format: "int64" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      endTimeOffset: Schema.optionalKey(
        Schema.Number.annotate({ format: "int64" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      destinationConfiguration: Schema.optionalKey(DestinationConfiguration),
      scheduleStartTime: Schema.optionalKey(
        Schema.Number.annotate({ format: "int64" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      scheduleEndTime: Schema.optionalKey(
        Schema.Number.annotate({ format: "int64" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      executionRoleArn: RoleArn,
      state: Schema.optionalKey(ScheduledQueryState),
    }),
);

export type UpdateScheduledQueryRequest = {
  readonly identifier: ScheduledQueryIdentifier;
  readonly description?: ScheduledQueryDescription;
  readonly queryLanguage: QueryLanguage;
  readonly queryString: QueryString;
  readonly logGroupIdentifiers?: ReadonlyArray<LogGroupIdentifier>;
  readonly scheduleExpression: ScheduleExpression;
  readonly timezone?: ScheduleTimezone;
  readonly startTimeOffset?: typeof Schema.Number.Type;
  readonly endTimeOffset?: typeof Schema.Number.Type;
  readonly destinationConfiguration?: DestinationConfiguration;
  readonly scheduleStartTime?: typeof Schema.Number.Type;
  readonly scheduleEndTime?: typeof Schema.Number.Type;
  readonly executionRoleArn: RoleArn;
  readonly state?: ScheduledQueryState;
};

export const UpdateScheduledQueryResponse = GetScheduledQueryResponse;

export type UpdateScheduledQueryResponse = {
  readonly scheduledQueryArn?: typeof Schema.String.Type;
  readonly name?: ScheduledQueryName;
  readonly description?: ScheduledQueryDescription;
  readonly queryLanguage?: QueryLanguage;
  readonly queryString?: QueryString;
  readonly logGroupIdentifiers?: ReadonlyArray<LogGroupIdentifier>;
  readonly scheduleExpression?: ScheduleExpression;
  readonly timezone?: ScheduleTimezone;
  readonly startTimeOffset?: typeof Schema.Number.Type;
  readonly endTimeOffset?: typeof Schema.Number.Type;
  readonly destinationConfiguration?: DestinationConfiguration;
  readonly state?: ScheduledQueryState;
  readonly scheduleType?: ScheduleType;
  readonly lastTriggeredTime?: typeof Schema.Number.Type;
  readonly lastExecutionStatus?: ExecutionStatus;
  readonly scheduleStartTime?: typeof Schema.Number.Type;
  readonly scheduleEndTime?: typeof Schema.Number.Type;
  readonly executionRoleArn?: RoleArn;
  readonly creationTime?: typeof Schema.Number.Type;
  readonly lastUpdatedTime?: typeof Schema.Number.Type;
};

export const ScheduledQuerySummary = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    scheduledQueryArn: Schema.optionalKey(Schema.String),
    name: Schema.optionalKey(ScheduledQueryName),
    state: Schema.optionalKey(ScheduledQueryState),
    scheduleType: Schema.optionalKey(ScheduleType),
    lastTriggeredTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    lastExecutionStatus: Schema.optionalKey(ExecutionStatus),
    scheduleExpression: Schema.optionalKey(ScheduleExpression),
    timezone: Schema.optionalKey(ScheduleTimezone),
    destinationConfiguration: Schema.optionalKey(DestinationConfiguration),
    creationTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    lastUpdatedTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }).annotate({ identifier: "ScheduledQuerySummary" }),
);

export type ScheduledQuerySummary = {
  readonly scheduledQueryArn?: typeof Schema.String.Type;
  readonly name?: ScheduledQueryName;
  readonly state?: ScheduledQueryState;
  readonly scheduleType?: ScheduleType;
  readonly lastTriggeredTime?: typeof Schema.Number.Type;
  readonly lastExecutionStatus?: ExecutionStatus;
  readonly scheduleExpression?: ScheduleExpression;
  readonly timezone?: ScheduleTimezone;
  readonly destinationConfiguration?: DestinationConfiguration;
  readonly creationTime?: typeof Schema.Number.Type;
  readonly lastUpdatedTime?: typeof Schema.Number.Type;
};

export const DescribeMetricFiltersResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      metricFilters: Schema.optionalKey(Schema.Array(MetricFilter)),
      nextToken: Schema.optionalKey(NextToken),
    }),
);

export type DescribeMetricFiltersResponse = {
  readonly metricFilters?: ReadonlyArray<MetricFilter>;
  readonly nextToken?: NextToken;
};

export const GetTransformerResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    logGroupIdentifier: Schema.optionalKey(LogGroupIdentifier),
    creationTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    lastModifiedTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    transformerConfig: Schema.optionalKey(
      Schema.Array(Processor).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(20).annotate({
          expected: "a value with a length of at most 20",
        }),
      ),
    ),
  }),
);

export type GetTransformerResponse = {
  readonly logGroupIdentifier?: LogGroupIdentifier;
  readonly creationTime?: typeof Schema.Number.Type;
  readonly lastModifiedTime?: typeof Schema.Number.Type;
  readonly transformerConfig?: ReadonlyArray<Processor>;
};

export const PutTransformerRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    logGroupIdentifier: LogGroupIdentifier,
    transformerConfig: Schema.Array(Processor).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(20).annotate({
        expected: "a value with a length of at most 20",
      }),
    ),
  }),
);

export type PutTransformerRequest = {
  readonly logGroupIdentifier: LogGroupIdentifier;
  readonly transformerConfig: ReadonlyArray<Processor>;
};

export const TestTransformerRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    transformerConfig: Schema.Array(Processor).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(20).annotate({
        expected: "a value with a length of at most 20",
      }),
    ),
    logEventMessages: Schema.Array(EventMessage).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(50).annotate({
        expected: "a value with a length of at most 50",
      }),
    ),
  }),
);

export type TestTransformerRequest = {
  readonly transformerConfig: ReadonlyArray<Processor>;
  readonly logEventMessages: ReadonlyArray<EventMessage>;
};

export const IntegrationDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union(
    [
      Schema.Struct({
        openSearchIntegrationDetails: OpenSearchIntegrationDetails,
      }).annotate({ title: "openSearchIntegrationDetails" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "IntegrationDetails" }),
);

export type IntegrationDetails = {
  readonly openSearchIntegrationDetails: OpenSearchIntegrationDetails;
};

export const ListScheduledQueriesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      nextToken: Schema.optionalKey(NextToken),
      scheduledQueries: Schema.optionalKey(Schema.Array(ScheduledQuerySummary)),
    }),
);

export type ListScheduledQueriesResponse = {
  readonly nextToken?: NextToken;
  readonly scheduledQueries?: ReadonlyArray<ScheduledQuerySummary>;
};

export const GetIntegrationResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    integrationName: Schema.optionalKey(IntegrationName),
    integrationType: Schema.optionalKey(IntegrationType),
    integrationStatus: Schema.optionalKey(IntegrationStatus),
    integrationDetails: Schema.optionalKey(IntegrationDetails),
  }),
);

export type GetIntegrationResponse = {
  readonly integrationName?: IntegrationName;
  readonly integrationType?: IntegrationType;
  readonly integrationStatus?: IntegrationStatus;
  readonly integrationDetails?: IntegrationDetails;
};
