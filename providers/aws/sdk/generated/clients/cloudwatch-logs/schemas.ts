// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import {
  type Codec,
  isGreaterThanOrEqualTo,
  isInt,
  isLessThanOrEqualTo,
  isMaxCodePoints,
  isMaxLength,
  isMaxProperties,
  isMinCodePoints,
  isMinLength,
  isMinProperties,
  isPattern,
  isPropertyNames,
  Literal,
  Never,
  optionalKey,
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  Number as Schema_Number,
  Record as Schema_Record,
  String as Schema_String,
  Struct,
  suspend,
  Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\.\\-_/#A-Za-z0-9]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\w+=/:,.@\\-\\*]*$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\-a-zA-Z0-9]+$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\w-]*$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]+)$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[^:*]*$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\w#+=/:,.@-]*$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:kms:[-a-z0-9]*:[0-9]*:key\\/[-a-z0-9]*$",
      "u",
    ),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9_]+$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9A-Za-z]+$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^vpce-[0-9a-f]{1,64}$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\d{12}$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\w_-]*$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\w]*$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\.\\-_/#A-Za-z0-9]*$", "u")),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[^:*$]*$", "u")),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(\\^?[\\.\\-_\\/#A-Za-z0-9]{3,24})(\\|\\^?[\\.\\-_\\/#A-Za-z0-9]{3,24}){0,4}$",
      "u",
    ),
  ),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\w+=/:,.@-]*$", "u")),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\S{36,128}$", "u")),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u")),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^!?\\*?([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)\\*?$", "u"),
  ),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z_][a-zA-Z0-9_]*$", "u")),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^https:\\/\\/[^\\x00-\\x20\\x7F\\x80-\\x9F\\xA0\\u1680\\u2000-\\u200A\\u2028\\u2029\\u202F\\u205F\\u3000]+$",
      "u",
    ),
  ),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[!#$%&'*+.^_`|~0-9A-Za-z\\-]+$", "u")),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^s3:\\/\\/[a-z0-9][\\.\\-a-z0-9]{1,61}[a-z0-9](\\/.*)?$",
      "u",
    ),
  ),
);

const schemaPattern_26 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\d+\\.\\d+(\\.\\d+)?$", "u")),
);

const schemaPattern_27 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\t\\x20-\\x7E]+$", "u")),
);

const schemaPattern_28 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^https:\\/\\/[\\.\\-_/#:A-Za-z0-9]+\\.com$", "u"),
  ),
);

const schemaPattern_29 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:secretsmanager:[a-z0-9\\-]+:[0-9]{12}:secret:.+$",
      "u",
    ),
  ),
);

const schemaPattern_30 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[^:\\x00-\\x1F\\x7F\\x80-\\x9F\\u2028\\u2029]+$",
      "u",
    ),
  ),
);

export const InvalidParameterException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: optionalKey(Schema_String),
  }),
);

export type InvalidParameterException = {
  readonly message?: typeof Schema_String.Type;
};

export const OperationAbortedException = InvalidParameterException;

export type OperationAbortedException = {
  readonly message?: typeof Schema_String.Type;
};

export const ResourceNotFoundException = InvalidParameterException;

export type ResourceNotFoundException = {
  readonly message?: typeof Schema_String.Type;
};

export const ServiceUnavailableException = InvalidParameterException;

export type ServiceUnavailableException = {
  readonly message?: typeof Schema_String.Type;
};

export const AccessDeniedException = InvalidParameterException;

export type AccessDeniedException = {
  readonly message?: typeof Schema_String.Type;
};

export const ThrottlingException = InvalidParameterException;

export type ThrottlingException = {
  readonly message?: typeof Schema_String.Type;
};

export const ValidationException = InvalidParameterException;

export type ValidationException = {
  readonly message?: typeof Schema_String.Type;
};

export const InternalServerException = InvalidParameterException;

export type InternalServerException = {
  readonly message?: typeof Schema_String.Type;
};

export const InvalidOperationException = InvalidParameterException;

export type InvalidOperationException = {
  readonly message?: typeof Schema_String.Type;
};

export const ConflictException = InvalidParameterException;

export type ConflictException = {
  readonly message?: typeof Schema_String.Type;
};

export const ServiceQuotaExceededException = InvalidParameterException;

export type ServiceQuotaExceededException = {
  readonly message?: typeof Schema_String.Type;
};

export const LimitExceededException = InvalidParameterException;

export type LimitExceededException = {
  readonly message?: typeof Schema_String.Type;
};

export const ResourceAlreadyExistsException = InvalidParameterException;

export type ResourceAlreadyExistsException = {
  readonly message?: typeof Schema_String.Type;
};

export const CreateLookupTableResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    lookupTableArn: optionalKey(Schema_String),
    createdAt: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }),
);

export type CreateLookupTableResponse = {
  readonly lookupTableArn?: typeof Schema_String.Type;
  readonly createdAt?: typeof Schema_Number.Type;
};

export const DeleteLookupTableRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    lookupTableArn: Schema_String,
  }),
);

export type DeleteLookupTableRequest = {
  readonly lookupTableArn: typeof Schema_String.Type;
};

export const DeleteQueryDefinitionResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      success: optionalKey(Schema_Boolean.annotate({ default: false })),
    }),
);

export type DeleteQueryDefinitionResponse = {
  readonly success?: typeof Schema_Boolean.Type;
};

export const GetLogFieldsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    dataSourceName: Schema_String,
    dataSourceType: Schema_String,
  }),
);

export type GetLogFieldsRequest = {
  readonly dataSourceName: typeof Schema_String.Type;
  readonly dataSourceType: typeof Schema_String.Type;
};

export const GetLogRecordRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    logRecordPointer: Schema_String,
    unmask: optionalKey(Schema_Boolean.annotate({ default: false })),
  }),
);

export type GetLogRecordRequest = {
  readonly logRecordPointer: typeof Schema_String.Type;
  readonly unmask?: typeof Schema_Boolean.Type;
};

export const GetLookupTableRequest = DeleteLookupTableRequest;

export type GetLookupTableRequest = {
  readonly lookupTableArn: typeof Schema_String.Type;
};

export const GetStorageTierPolicyRequest = /* @__PURE__ */ initializeSchema(
  () => Schema_Record(Schema_String, Never),
);

export type GetStorageTierPolicyRequest = Readonly<
  Record<typeof Schema_String.Type, typeof Never.Type>
>;

export const UnrecognizedClientException = InvalidParameterException;

export type UnrecognizedClientException = {
  readonly message?: typeof Schema_String.Type;
};

export const StopQueryResponse = DeleteQueryDefinitionResponse;

export type StopQueryResponse = {
  readonly success?: typeof Schema_Boolean.Type;
};

export const UpdateLookupTableResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    lookupTableArn: optionalKey(Schema_String),
    lastUpdatedTime: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }),
);

export type UpdateLookupTableResponse = {
  readonly lookupTableArn?: typeof Schema_String.Type;
  readonly lastUpdatedTime?: typeof Schema_Number.Type;
};

export const LogGroupName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(512),
    schemaPattern.annotate({ identifier: "LogGroupName" }),
  ),
);

export type LogGroupName = typeof Schema_String.Type;

export const KmsKeyId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(256).annotate({ identifier: "KmsKeyId" }),
  ),
);

export type KmsKeyId = typeof Schema_String.Type;

export const ResourceIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2048),
    schemaPattern_2.annotate({ identifier: "ResourceIdentifier" }),
  ),
);

export type ResourceIdentifier = typeof Schema_String.Type;

export const DataSource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String,
    type: optionalKey(Schema_String),
  }).annotate({ identifier: "DataSource" }),
);

export type DataSource = {
  readonly name: typeof Schema_String.Type;
  readonly type?: typeof Schema_String.Type;
};

export const S3TableIntegrationSourceIdentifier =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048).annotate({
        identifier: "S3TableIntegrationSourceIdentifier",
      }),
    ),
  );

export type S3TableIntegrationSourceIdentifier = typeof Schema_String.Type;

export const ExportTaskId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(512).annotate({ identifier: "ExportTaskId" }),
  ),
);

export type ExportTaskId = typeof Schema_String.Type;

export const ImportId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256),
    schemaPattern_3.annotate({ identifier: "ImportId" }),
  ),
);

export type ImportId = typeof Schema_String.Type;

export const ImportStatistics = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    bytesImported: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }).annotate({ identifier: "ImportStatistics" }),
);

export type ImportStatistics = {
  readonly bytesImported?: typeof Schema_Number.Type;
};

export const ImportStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("IN_PROGRESS"),
    Literal("CANCELLED"),
    Literal("COMPLETED"),
    Literal("FAILED"),
  ]).annotate({ identifier: "ImportStatus" }),
);

export type ImportStatus = "IN_PROGRESS" | "CANCELLED" | "COMPLETED" | "FAILED";

export const DeliverySourceName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(60),
    schemaPattern_4.annotate({ identifier: "DeliverySourceName" }),
  ),
);

export type DeliverySourceName = typeof Schema_String.Type;

export const FieldHeader = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64).annotate({ identifier: "FieldHeader" }),
  ),
);

export type FieldHeader = typeof Schema_String.Type;

export const FieldDelimiter = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(5).annotate({ identifier: "FieldDelimiter" }),
  ),
);

export type FieldDelimiter = typeof Schema_String.Type;

export const ExportTaskName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(512).annotate({ identifier: "ExportTaskName" }),
  ),
);

export type ExportTaskName = typeof Schema_String.Type;

export const LogStreamName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(512),
    schemaPattern_6.annotate({ identifier: "LogStreamName" }),
  ),
);

export type LogStreamName = typeof Schema_String.Type;

export const ExportDestinationBucket = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(512).annotate({ identifier: "ExportDestinationBucket" }),
  ),
);

export type ExportDestinationBucket = typeof Schema_String.Type;

export const RoleArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(isMinLength(1).annotate({ identifier: "RoleArn" })),
);

export type RoleArn = typeof Schema_String.Type;

export const ImportFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    startEventTime: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    endEventTime: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }).annotate({ identifier: "ImportFilter" }),
);

export type ImportFilter = {
  readonly startEventTime?: typeof Schema_Number.Type;
  readonly endEventTime?: typeof Schema_Number.Type;
};

export const LogGroupArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2048),
    schemaPattern_7.annotate({ identifier: "LogGroupArn" }),
  ),
);

export type LogGroupArn = typeof Schema_String.Type;

export const DetectorName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(isMinLength(1).annotate({ identifier: "DetectorName" })),
);

export type DetectorName = typeof Schema_String.Type;

export const EvaluationFrequency = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ONE_MIN"),
    Literal("FIVE_MIN"),
    Literal("TEN_MIN"),
    Literal("FIFTEEN_MIN"),
    Literal("THIRTY_MIN"),
    Literal("ONE_HOUR"),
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
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(1024).annotate({ identifier: "FilterPattern" }),
  ),
);

export type FilterPattern = typeof Schema_String.Type;

export const DetectorKmsKeyArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(256),
    schemaPattern_8.annotate({ identifier: "DetectorKmsKeyArn" }),
  ),
);

export type DetectorKmsKeyArn = typeof Schema_String.Type;

export const AnomalyDetectorArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    schemaPattern_7.annotate({ identifier: "AnomalyDetectorArn" }),
  ),
);

export type AnomalyDetectorArn = typeof Schema_String.Type;

export const LogGroupClass = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("STANDARD"),
    Literal("INFREQUENT_ACCESS"),
    Literal("DELIVERY"),
    Literal("ESSENTIALS"),
  ]).annotate({ identifier: "LogGroupClass" }),
);

export type LogGroupClass =
  | "STANDARD"
  | "INFREQUENT_ACCESS"
  | "DELIVERY"
  | "ESSENTIALS";

export const LookupTableName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256),
    schemaPattern_9.annotate({ identifier: "LookupTableName" }),
  ),
);

export type LookupTableName = typeof Schema_String.Type;

export const LookupTableDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(1024).annotate({ identifier: "LookupTableDescription" }),
  ),
);

export type LookupTableDescription = typeof Schema_String.Type;

export const TableBody = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(10485760).annotate({ identifier: "TableBody" }),
  ),
);

export type TableBody = typeof Schema_String.Type;

export const QueryId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256).annotate({ identifier: "QueryId" }),
  ),
);

export type QueryId = typeof Schema_String.Type;

export const ScheduledQueryName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(300).annotate({ identifier: "ScheduledQueryName" }),
  ),
);

export type ScheduledQueryName = typeof Schema_String.Type;

export const ScheduledQueryDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(1024).annotate({ identifier: "ScheduledQueryDescription" }),
  ),
);

export type ScheduledQueryDescription = typeof Schema_String.Type;

export const QueryLanguage = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("CWLI"), Literal("SQL"), Literal("PPL")]).annotate({
    identifier: "QueryLanguage",
  }),
);

export type QueryLanguage = "CWLI" | "SQL" | "PPL";

export const QueryString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(10000).annotate({ identifier: "QueryString" }),
  ),
);

export type QueryString = typeof Schema_String.Type;

export const LogGroupIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2048),
    schemaPattern_7.annotate({ identifier: "LogGroupIdentifier" }),
  ),
);

export type LogGroupIdentifier = typeof Schema_String.Type;

export const ScheduleExpression = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(256).annotate({ identifier: "ScheduleExpression" }),
  ),
);

export type ScheduleExpression = typeof Schema_String.Type;

export const ScheduleTimezone = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1).annotate({ identifier: "ScheduleTimezone" }),
  ),
);

export type ScheduleTimezone = typeof Schema_String.Type;

export const ScheduledQueryState = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ENABLED"), Literal("DISABLED")]).annotate({
    identifier: "ScheduledQueryState",
  }),
);

export type ScheduledQueryState = "ENABLED" | "DISABLED";

export const PolicyType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("DATA_PROTECTION_POLICY"),
    Literal("SUBSCRIPTION_FILTER_POLICY"),
    Literal("FIELD_INDEX_POLICY"),
    Literal("TRANSFORMER_POLICY"),
    Literal("METRIC_EXTRACTION_POLICY"),
    Literal("RETENTION_POLICY"),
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
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64),
    schemaPattern_10.annotate({ identifier: "DeliveryId" }),
  ),
);

export type DeliveryId = typeof Schema_String.Type;

export const DeliveryDestinationName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(60),
    schemaPattern_4.annotate({ identifier: "DeliveryDestinationName" }),
  ),
);

export type DeliveryDestinationName = typeof Schema_String.Type;

export const DestinationName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(512),
    schemaPattern_6.annotate({ identifier: "DestinationName" }),
  ),
);

export type DestinationName = typeof Schema_String.Type;

export const IntegrationName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(50),
    schemaPattern.annotate({ identifier: "IntegrationName" }),
  ),
);

export type IntegrationName = typeof Schema_String.Type;

export const FilterName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(512),
    schemaPattern_6.annotate({ identifier: "FilterName" }),
  ),
);

export type FilterName = typeof Schema_String.Type;

export const ExpectedRevisionId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1).annotate({ identifier: "ExpectedRevisionId" }),
  ),
);

export type ExpectedRevisionId = typeof Schema_String.Type;

export const ScheduledQueryIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(300).annotate({ identifier: "ScheduledQueryIdentifier" }),
  ),
);

export type ScheduledQueryIdentifier = typeof Schema_String.Type;

export const VpcEndpointId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_11.annotate({ identifier: "VpcEndpointId" }),
  ),
);

export type VpcEndpointId = typeof Schema_String.Type;

export const AccountId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(12),
    isMaxCodePoints(12),
    schemaPattern_12.annotate({ identifier: "AccountId" }),
  ),
);

export type AccountId = typeof Schema_String.Type;

export const NextToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(isMinLength(1).annotate({ identifier: "NextToken" })),
);

export type NextToken = typeof Schema_String.Type;

export const Service = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255),
    schemaPattern_13.annotate({ identifier: "Service" }),
  ),
);

export type Service = typeof Schema_String.Type;

export const LogType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255),
    schemaPattern_14.annotate({ identifier: "LogType" }),
  ),
);

export type LogType = typeof Schema_String.Type;

export const ResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255),
    schemaPattern_13.annotate({ identifier: "ResourceType" }),
  ),
);

export type ResourceType = typeof Schema_String.Type;

export const DeliveryDestinationType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("S3"),
    Literal("CWL"),
    Literal("FH"),
    Literal("XRAY"),
  ]).annotate({ identifier: "DeliveryDestinationType" }),
);

export type DeliveryDestinationType = "S3" | "CWL" | "FH" | "XRAY";

export const ExportTaskStatusCode = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CANCELLED"),
    Literal("COMPLETED"),
    Literal("FAILED"),
    Literal("PENDING"),
    Literal("PENDING_CANCEL"),
    Literal("RUNNING"),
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
  Union([
    Literal("DEFAULT"),
    Literal("CUSTOM"),
    Literal("AUTO"),
    Literal("INACTIVE"),
  ]).annotate({ identifier: "IndexCategory" }),
);

export type IndexCategory = "DEFAULT" | "CUSTOM" | "AUTO" | "INACTIVE";

export const LogGroupNamePattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(512),
    schemaPattern_15.annotate({ identifier: "LogGroupNamePattern" }),
  ),
);

export type LogGroupNamePattern = typeof Schema_String.Type;

export const OrderBy = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("LogStreamName"), Literal("LastEventTime")]).annotate({
    identifier: "OrderBy",
  }),
);

export type OrderBy = "LogStreamName" | "LastEventTime";

export const MetricName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(255),
    schemaPattern_16.annotate({ identifier: "MetricName" }),
  ),
);

export type MetricName = typeof Schema_String.Type;

export const MetricNamespace = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(255),
    schemaPattern_16.annotate({ identifier: "MetricNamespace" }),
  ),
);

export type MetricNamespace = typeof Schema_String.Type;

export const QueryStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Scheduled"),
    Literal("Running"),
    Literal("Complete"),
    Literal("Failed"),
    Literal("Cancelled"),
    Literal("Timeout"),
    Literal("Unknown"),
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
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255).annotate({ identifier: "QueryDefinitionName" }),
  ),
);

export type QueryDefinitionName = typeof Schema_String.Type;

export const PolicyScope = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ACCOUNT"), Literal("RESOURCE")]).annotate({
    identifier: "PolicyScope",
  }),
);

export type PolicyScope = "ACCOUNT" | "RESOURCE";

export const IntegrationType = /* @__PURE__ */ initializeSchema(() =>
  Literal("OPENSEARCH").annotate({ identifier: "IntegrationType" }),
);

export type IntegrationType = "OPENSEARCH";

export const IntegrationStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("PROVISIONING"),
    Literal("ACTIVE"),
    Literal("FAILED"),
  ]).annotate({ identifier: "IntegrationStatus" }),
);

export type IntegrationStatus = "PROVISIONING" | "ACTIVE" | "FAILED";

export const AnomalyDetectorStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("INITIALIZING"),
    Literal("TRAINING"),
    Literal("ANALYZING"),
    Literal("FAILED"),
    Literal("DELETED"),
    Literal("PAUSED"),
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
  Struct({
    name: optionalKey(Schema_String),
    percent: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }).annotate({ identifier: "LogGroupField" }),
);

export type LogGroupField = {
  readonly name?: typeof Schema_String.Type;
  readonly percent?: typeof Schema_Number.Type;
};

export const LogObjectPointer = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(512).annotate({ identifier: "LogObjectPointer" }),
  ),
);

export type LogObjectPointer = typeof Schema_String.Type;

export const LogRecord = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "LogRecord",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type LogRecord = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const GetQueryResultsNextToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(1024).annotate({ identifier: "GetQueryResultsNextToken" }),
  ),
);

export type GetQueryResultsNextToken = typeof Schema_String.Type;

export const ResultField = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    field: optionalKey(Schema_String),
    value: optionalKey(Schema_String),
  }).annotate({ identifier: "ResultField" }),
);

export type ResultField = {
  readonly field?: typeof Schema_String.Type;
  readonly value?: typeof Schema_String.Type;
};

export const QueryStatistics = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    recordsMatched: optionalKey(
      Schema_Number.annotate({ format: "double", default: 0 }).check(
        Schema_isFinite(),
      ),
    ),
    recordsScanned: optionalKey(
      Schema_Number.annotate({ format: "double", default: 0 }).check(
        Schema_isFinite(),
      ),
    ),
    estimatedRecordsSkipped: optionalKey(
      Schema_Number.annotate({ format: "double", default: 0 }).check(
        Schema_isFinite(),
      ),
    ),
    bytesScanned: optionalKey(
      Schema_Number.annotate({ format: "double", default: 0 }).check(
        Schema_isFinite(),
      ),
    ),
    estimatedBytesSkipped: optionalKey(
      Schema_Number.annotate({ format: "double", default: 0 }).check(
        Schema_isFinite(),
      ),
    ),
    logGroupsScanned: optionalKey(
      Schema_Number.annotate({ format: "double", default: 0 }).check(
        Schema_isFinite(),
      ),
    ),
    resultCount: optionalKey(
      Schema_Number.annotate({ format: "double", default: 0 }).check(
        Schema_isFinite(),
      ),
    ),
  }).annotate({ identifier: "QueryStatistics" }),
);

export type QueryStatistics = {
  readonly recordsMatched?: typeof Schema_Number.Type;
  readonly recordsScanned?: typeof Schema_Number.Type;
  readonly estimatedRecordsSkipped?: typeof Schema_Number.Type;
  readonly bytesScanned?: typeof Schema_Number.Type;
  readonly estimatedBytesSkipped?: typeof Schema_Number.Type;
  readonly logGroupsScanned?: typeof Schema_Number.Type;
  readonly resultCount?: typeof Schema_Number.Type;
};

export const EncryptionKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(256).annotate({ identifier: "EncryptionKey" }),
  ),
);

export type EncryptionKey = typeof Schema_String.Type;

export const ScheduleType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("CUSTOMER_MANAGED"), Literal("AWS_MANAGED")]).annotate({
    identifier: "ScheduleType",
  }),
);

export type ScheduleType = "CUSTOMER_MANAGED" | "AWS_MANAGED";

export const ExecutionStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Running"),
    Literal("InvalidQuery"),
    Literal("Complete"),
    Literal("Failed"),
    Literal("Timeout"),
  ]).annotate({ identifier: "ExecutionStatus" }),
);

export type ExecutionStatus =
  | "Running"
  | "InvalidQuery"
  | "Complete"
  | "Failed"
  | "Timeout";

export const StorageTier = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("STANDARD"), Literal("INTELLIGENT_TIERING")]).annotate({
    identifier: "StorageTier",
  }),
);

export type StorageTier = "STANDARD" | "INTELLIGENT_TIERING";

export const LogGroupNameRegexPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(3),
    isMaxCodePoints(129),
    schemaPattern_17.annotate({ identifier: "LogGroupNameRegexPattern" }),
  ),
);

export type LogGroupNameRegexPattern = typeof Schema_String.Type;

export const DataSourceFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String,
    type: optionalKey(Schema_String),
  }).annotate({ identifier: "DataSourceFilter" }),
);

export type DataSourceFilter = {
  readonly name: typeof Schema_String.Type;
  readonly type?: typeof Schema_String.Type;
};

export const ListAggregateLogGroupSummariesGroupBy =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("DATA_SOURCE_NAME_TYPE_AND_FORMAT"),
      Literal("DATA_SOURCE_NAME_AND_TYPE"),
    ]).annotate({ identifier: "ListAggregateLogGroupSummariesGroupBy" }),
  );

export type ListAggregateLogGroupSummariesGroupBy =
  | "DATA_SOURCE_NAME_TYPE_AND_FORMAT"
  | "DATA_SOURCE_NAME_AND_TYPE";

export const SuppressionState = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("SUPPRESSED"), Literal("UNSUPPRESSED")]).annotate({
    identifier: "SuppressionState",
  }),
);

export type SuppressionState = "SUPPRESSED" | "UNSUPPRESSED";

export const IntegrationNamePrefix = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(50),
    schemaPattern.annotate({ identifier: "IntegrationNamePrefix" }),
  ),
);

export type IntegrationNamePrefix = typeof Schema_String.Type;

export const FieldIndexName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(512),
    schemaPattern.annotate({ identifier: "FieldIndexName" }),
  ),
);

export type FieldIndexName = typeof Schema_String.Type;

export const AmazonResourceName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1011),
    schemaPattern_18.annotate({ identifier: "AmazonResourceName" }),
  ),
);

export type AmazonResourceName = typeof Schema_String.Type;

export const Scope = /* @__PURE__ */ initializeSchema(() =>
  Literal("ALL").annotate({ identifier: "Scope" }),
);

export type Scope = "ALL";

export const OutputFormat = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("json"),
    Literal("plain"),
    Literal("w3c"),
    Literal("raw"),
    Literal("parquet"),
  ]).annotate({ identifier: "OutputFormat" }),
);

export type OutputFormat = "json" | "plain" | "w3c" | "raw" | "parquet";

export const DeliveryDestinationConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      destinationResourceArn: Schema_String,
    }).annotate({ identifier: "DeliveryDestinationConfiguration" }),
  );

export type DeliveryDestinationConfiguration = {
  readonly destinationResourceArn: typeof Schema_String.Type;
};

export const DeliveryDestinationPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(51200).annotate({
      identifier: "DeliveryDestinationPolicy",
    }),
  ),
);

export type DeliveryDestinationPolicy = typeof Schema_String.Type;

export const TargetArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(isMinLength(1).annotate({ identifier: "TargetArn" })),
);

export type TargetArn = typeof Schema_String.Type;

export const AccessPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(isMinLength(1).annotate({ identifier: "AccessPolicy" })),
);

export type AccessPolicy = typeof Schema_String.Type;

export const PolicyDocument = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(51200).annotate({ identifier: "PolicyDocument" }),
  ),
);

export type PolicyDocument = typeof Schema_String.Type;

export const SequenceToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(isMinLength(1).annotate({ identifier: "SequenceToken" })),
);

export type SequenceToken = typeof Schema_String.Type;

export const RejectedLogEventsInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    tooNewLogEventStartIndex: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    tooOldLogEventEndIndex: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    expiredLogEventEndIndex: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
  }).annotate({ identifier: "RejectedLogEventsInfo" }),
);

export type RejectedLogEventsInfo = {
  readonly tooNewLogEventStartIndex?: typeof Schema_Number.Type;
  readonly tooOldLogEventEndIndex?: typeof Schema_Number.Type;
  readonly expiredLogEventEndIndex?: typeof Schema_Number.Type;
};

export const FieldSelectionCriteria = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(2000).annotate({ identifier: "FieldSelectionCriteria" }),
  ),
);

export type FieldSelectionCriteria = typeof Schema_String.Type;

export const QueryDefinitionString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(10000).annotate({ identifier: "QueryDefinitionString" }),
  ),
);

export type QueryDefinitionString = typeof Schema_String.Type;

export const ClientToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(36),
    isMaxCodePoints(128),
    schemaPattern_19.annotate({ identifier: "ClientToken" }),
  ),
);

export type ClientToken = typeof Schema_String.Type;

export const DestinationArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1).annotate({ identifier: "DestinationArn" }),
  ),
);

export type DestinationArn = typeof Schema_String.Type;

export const Distribution = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("Random"), Literal("ByLogStream")]).annotate({
    identifier: "Distribution",
  }),
);

export type Distribution = "Random" | "ByLogStream";

export const EventMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(isMinLength(1).annotate({ identifier: "EventMessage" })),
);

export type EventMessage = typeof Schema_String.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_5.annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof Schema_String.Type;

export const AnomalyId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(36),
    isMaxCodePoints(36).annotate({ identifier: "AnomalyId" }),
  ),
);

export type AnomalyId = typeof Schema_String.Type;

export const PatternId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(32),
    isMaxCodePoints(32).annotate({ identifier: "PatternId" }),
  ),
);

export type PatternId = typeof Schema_String.Type;

export const SuppressionType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("LIMITED"), Literal("INFINITE")]).annotate({
    identifier: "SuppressionType",
  }),
);

export type SuppressionType = "LIMITED" | "INFINITE";

export const InternalStreamingException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: optionalKey(Schema_String),
  }).annotate({ identifier: "InternalStreamingException" }),
);

export type InternalStreamingException = {
  readonly message?: typeof Schema_String.Type;
};

export const FieldsData = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    data: optionalKey(Schema_String),
  }).annotate({ identifier: "FieldsData" }),
);

export type FieldsData = {
  readonly data?: typeof Schema_String.Type;
};

export const SessionStreamingException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: optionalKey(Schema_String),
  }).annotate({ identifier: "SessionStreamingException" }),
);

export type SessionStreamingException = {
  readonly message?: typeof Schema_String.Type;
};

export const SessionTimeoutException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: optionalKey(Schema_String),
  }).annotate({ identifier: "SessionTimeoutException" }),
);

export type SessionTimeoutException = {
  readonly message?: typeof Schema_String.Type;
};

export const DeliverySuffixPath = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256).annotate({ identifier: "DeliverySuffixPath" }),
  ),
);

export type DeliverySuffixPath = typeof Schema_String.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(256),
    schemaPattern_20.annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof Schema_String.Type;

export const DeliverySourceStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ACTIVE"), Literal("INACTIVE")]).annotate({
    identifier: "DeliverySourceStatus",
  }),
);

export type DeliverySourceStatus = "ACTIVE" | "INACTIVE";

export const DeliverySourceStatusReason = /* @__PURE__ */ initializeSchema(() =>
  Literal("RESOURCE_DELETED").annotate({
    identifier: "DeliverySourceStatusReason",
  }),
);

export type DeliverySourceStatusReason = "RESOURCE_DELETED";

export const ExportTaskExecutionInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    creationTime: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    completionTime: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }).annotate({ identifier: "ExportTaskExecutionInfo" }),
);

export type ExportTaskExecutionInfo = {
  readonly creationTime?: typeof Schema_Number.Type;
  readonly completionTime?: typeof Schema_Number.Type;
};

export const IndexType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("FACET"), Literal("FIELD_INDEX")]).annotate({
    identifier: "IndexType",
  }),
);

export type IndexType = "FACET" | "FIELD_INDEX";

export const BatchId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256).annotate({ identifier: "BatchId" }),
  ),
);

export type BatchId = typeof Schema_String.Type;

export const IndexSource = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ACCOUNT"), Literal("LOG_GROUP")]).annotate({
    identifier: "IndexSource",
  }),
);

export type IndexSource = "ACCOUNT" | "LOG_GROUP";

export const DataProtectionStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ACTIVATED"),
    Literal("DELETED"),
    Literal("ARCHIVED"),
    Literal("DISABLED"),
  ]).annotate({ identifier: "DataProtectionStatus" }),
);

export type DataProtectionStatus =
  | "ACTIVATED"
  | "DELETED"
  | "ARCHIVED"
  | "DISABLED";

export const InheritedProperty = /* @__PURE__ */ initializeSchema(() =>
  Literal("ACCOUNT_DATA_PROTECTION").annotate({
    identifier: "InheritedProperty",
  }),
);

export type InheritedProperty = "ACCOUNT_DATA_PROTECTION";

export const UserIdentity = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2048).annotate({ identifier: "UserIdentity" }),
  ),
);

export type UserIdentity = typeof Schema_String.Type;

export const LogFieldName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256).annotate({ identifier: "LogFieldName" }),
  ),
);

export type LogFieldName = typeof Schema_String.Type;

export const LogFieldType: Codec<LogFieldType> =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      type: optionalKey(Schema_String),
      element: optionalKey(suspend((): Codec<LogFieldType> => LogFieldType)),
      fields: optionalKey(
        Schema_Array(
          suspend((): Codec<LogFieldsListItem> => LogFieldsListItem),
        ),
      ),
    }).annotate({ identifier: "LogFieldType" }),
  );

export type LogFieldType = {
  readonly type?: typeof Schema_String.Type;
  readonly element?: LogFieldType;
  readonly fields?: ReadonlyArray<LogFieldsListItem>;
};

export const GroupingIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    key: optionalKey(Schema_String),
    value: optionalKey(Schema_String),
  }).annotate({ identifier: "GroupingIdentifier" }),
);

export type GroupingIdentifier = {
  readonly key?: typeof Schema_String.Type;
  readonly value?: typeof Schema_String.Type;
};

export const PatternString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(isMinLength(1).annotate({ identifier: "PatternString" })),
);

export type PatternString = typeof Schema_String.Type;

export const PatternRegex = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(isMinLength(1).annotate({ identifier: "PatternRegex" })),
);

export type PatternRegex = typeof Schema_String.Type;

export const Priority = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(isMinLength(1).annotate({ identifier: "Priority" })),
);

export type Priority = typeof Schema_String.Type;

export const Description = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(isMinLength(1).annotate({ identifier: "Description" })),
);

export type Description = typeof Schema_String.Type;

export const State = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Active"),
    Literal("Suppressed"),
    Literal("Baseline"),
  ]).annotate({ identifier: "State" }),
);

export type State = "Active" | "Suppressed" | "Baseline";

export const Histogram = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Number.annotate({ format: "int64", default: 0 }).check(isInt()),
  ).check(
    isPropertyNames(Schema_String.check(isMinLength(1))).annotate({
      identifier: "Histogram",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Histogram = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_Number.Type>
>;

export const TagFilterKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_5.annotate({ identifier: "TagFilterKey" }),
  ),
);

export type TagFilterKey = typeof Schema_String.Type;

export const TagFilterValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(259),
    schemaPattern_21.annotate({ identifier: "TagFilterValue" }),
  ),
);

export type TagFilterValue = typeof Schema_String.Type;

export const S3TableIntegrationSourceStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("ACTIVE"),
      Literal("UNHEALTHY"),
      Literal("FAILED"),
      Literal("DATA_SOURCE_DELETE_IN_PROGRESS"),
    ]).annotate({ identifier: "S3TableIntegrationSourceStatus" }),
);

export type S3TableIntegrationSourceStatus =
  | "ACTIVE"
  | "UNHEALTHY"
  | "FAILED"
  | "DATA_SOURCE_DELETE_IN_PROGRESS";

export const S3TableIntegrationSourceStatusReason =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      isMinLength(1).annotate({
        identifier: "S3TableIntegrationSourceStatusReason",
      }),
    ),
  );

export type S3TableIntegrationSourceStatusReason = typeof Schema_String.Type;

export const SyslogSourceType = /* @__PURE__ */ initializeSchema(() =>
  Literal("VPCE").annotate({ identifier: "SyslogSourceType" }),
);

export type SyslogSourceType = "VPCE";

export const DeliverySourceConfigurationValue =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255).annotate({
        identifier: "DeliverySourceConfigurationValue",
      }),
    ),
  );

export type DeliverySourceConfigurationValue = typeof Schema_String.Type;

export const OpenSearchResourceConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    kmsKeyArn: optionalKey(Schema_String),
    dataSourceRoleArn: Schema_String,
    dashboardViewerPrincipals: Schema_Array(Schema_String),
    applicationArn: optionalKey(Schema_String),
    retentionDays: Schema_Number.annotate({ format: "int32" }).check(
      isInt(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      isLessThanOrEqualTo(30).annotate({
        expected: "a value less than or equal to 30",
      }),
    ),
  }).annotate({ identifier: "OpenSearchResourceConfig" }),
);

export type OpenSearchResourceConfig = {
  readonly kmsKeyArn?: typeof Schema_String.Type;
  readonly dataSourceRoleArn: typeof Schema_String.Type;
  readonly dashboardViewerPrincipals: ReadonlyArray<typeof Schema_String.Type>;
  readonly applicationArn?: typeof Schema_String.Type;
  readonly retentionDays: typeof Schema_Number.Type;
};

export const EntityRejectionErrorType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("InvalidEntity"),
    Literal("InvalidTypeValue"),
    Literal("InvalidKeyAttributes"),
    Literal("InvalidAttributes"),
    Literal("EntitySizeTooLarge"),
    Literal("UnsupportedLogGroupType"),
    Literal("MissingRequiredFields"),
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
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(100).annotate({ identifier: "MetricValue" }),
  ),
);

export type MetricValue = typeof Schema_String.Type;

export const StandardUnit = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Seconds"),
    Literal("Microseconds"),
    Literal("Milliseconds"),
    Literal("Bytes"),
    Literal("Kilobytes"),
    Literal("Megabytes"),
    Literal("Gigabytes"),
    Literal("Terabytes"),
    Literal("Bits"),
    Literal("Kilobits"),
    Literal("Megabits"),
    Literal("Gigabits"),
    Literal("Terabits"),
    Literal("Percent"),
    Literal("Count"),
    Literal("Bytes/Second"),
    Literal("Kilobytes/Second"),
    Literal("Megabytes/Second"),
    Literal("Gigabytes/Second"),
    Literal("Terabytes/Second"),
    Literal("Bits/Second"),
    Literal("Kilobits/Second"),
    Literal("Megabits/Second"),
    Literal("Gigabits/Second"),
    Literal("Terabits/Second"),
    Literal("Count/Second"),
    Literal("None"),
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
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_22.annotate({ identifier: "QueryParameterName" }),
  ),
);

export type QueryParameterName = typeof Schema_String.Type;

export const QueryParameterDefaultValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(1024).annotate({
      identifier: "QueryParameterDefaultValue",
    }),
  ),
);

export type QueryParameterDefaultValue = typeof Schema_String.Type;

export const QueryParameterDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(512).annotate({ identifier: "QueryParameterDescription" }),
  ),
);

export type QueryParameterDescription = typeof Schema_String.Type;

export const HttpEndpointUrl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(9),
    isMaxCodePoints(2048),
    schemaPattern_23.annotate({ identifier: "HttpEndpointUrl" }),
  ),
);

export type HttpEndpointUrl = typeof Schema_String.Type;

export const QueryCompileErrorLocation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    startCharOffset: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    endCharOffset: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
  }).annotate({ identifier: "QueryCompileErrorLocation" }),
);

export type QueryCompileErrorLocation = {
  readonly startCharOffset?: typeof Schema_Number.Type;
  readonly endCharOffset?: typeof Schema_Number.Type;
};

export const ExtractedValues = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "ExtractedValues",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ExtractedValues = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const TransformedEventMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1).annotate({ identifier: "TransformedEventMessage" }),
  ),
);

export type TransformedEventMessage = typeof Schema_String.Type;

export const SuppressionUnit = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("SECONDS"), Literal("MINUTES"), Literal("HOURS")]).annotate({
    identifier: "SuppressionUnit",
  }),
);

export type SuppressionUnit = "SECONDS" | "MINUTES" | "HOURS";

export const RequestId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(256).annotate({ identifier: "RequestId" }),
  ),
);

export type RequestId = typeof Schema_String.Type;

export const SessionId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(256).annotate({ identifier: "SessionId" }),
  ),
);

export type SessionId = typeof Schema_String.Type;

export const LiveTailSessionMetadata = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sampled: optionalKey(Schema_Boolean.annotate({ default: false })),
  }).annotate({ identifier: "LiveTailSessionMetadata" }),
);

export type LiveTailSessionMetadata = {
  readonly sampled?: typeof Schema_Boolean.Type;
};

export const S3Uri = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(1024),
    schemaPattern_25.annotate({ identifier: "S3Uri" }),
  ),
);

export type S3Uri = typeof Schema_String.Type;

export const RetentionValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(12).annotate({ identifier: "RetentionValue" }),
  ),
);

export type RetentionValue = typeof Schema_String.Type;

export const DeliverySourceConfigurationSchemaField =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256).annotate({
        identifier: "DeliverySourceConfigurationSchemaField",
      }),
    ),
  );

export type DeliverySourceConfigurationSchemaField = typeof Schema_String.Type;

export const DeliverySourceConfigurationSchemaValueType =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("string"),
      Literal("boolean"),
      Literal("int"),
      Literal("double"),
      Literal("long"),
    ]).annotate({ identifier: "DeliverySourceConfigurationSchemaValueType" }),
  );

export type DeliverySourceConfigurationSchemaValueType =
  | "string"
  | "boolean"
  | "int"
  | "double"
  | "long";

export const S3TablesDatasourceName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256).annotate({ identifier: "S3TablesDatasourceName" }),
  ),
);

export type S3TablesDatasourceName = typeof Schema_String.Type;

export const S3TablesDatasourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256).annotate({ identifier: "S3TablesDatasourceType" }),
  ),
);

export type S3TablesDatasourceType = typeof Schema_String.Type;

export const ScheduledQueryDestinationType = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("S3"), Literal("LOOKUP_TABLE")]).annotate({
      identifier: "ScheduledQueryDestinationType",
    }),
);

export type ScheduledQueryDestinationType = "S3" | "LOOKUP_TABLE";

export const ActionStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("IN_PROGRESS"),
    Literal("CLIENT_ERROR"),
    Literal("FAILED"),
    Literal("COMPLETE"),
  ]).annotate({ identifier: "ActionStatus" }),
);

export type ActionStatus =
  | "IN_PROGRESS"
  | "CLIENT_ERROR"
  | "FAILED"
  | "COMPLETE";

export const QuoteCharacter = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1).annotate({ identifier: "QuoteCharacter" }),
  ),
);

export type QuoteCharacter = typeof Schema_String.Type;

export const Delimiter = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2).annotate({ identifier: "Delimiter" }),
  ),
);

export type Delimiter = typeof Schema_String.Type;

export const Column = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128).annotate({ identifier: "Column" }),
  ),
);

export type Column = typeof Schema_String.Type;

export const Source = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128).annotate({ identifier: "Source" }),
  ),
);

export type Source = typeof Schema_String.Type;

export const DestinationField = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128).annotate({ identifier: "DestinationField" }),
  ),
);

export type DestinationField = typeof Schema_String.Type;

export const Target = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128).annotate({ identifier: "Target" }),
  ),
);

export type Target = typeof Schema_String.Type;

export const TargetFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64).annotate({ identifier: "TargetFormat" }),
  ),
);

export type TargetFormat = typeof Schema_String.Type;

export const MatchPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(isMinLength(1).annotate({ identifier: "MatchPattern" })),
);

export type MatchPattern = typeof Schema_String.Type;

export const SourceTimezone = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1).annotate({ identifier: "SourceTimezone" }),
  ),
);

export type SourceTimezone = typeof Schema_String.Type;

export const TargetTimezone = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1).annotate({ identifier: "TargetTimezone" }),
  ),
);

export type TargetTimezone = typeof Schema_String.Type;

export const Locale = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(isMinLength(1).annotate({ identifier: "Locale" })),
);

export type Locale = typeof Schema_String.Type;

export const WithKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(isMinLength(1).annotate({ identifier: "WithKey" })),
);

export type WithKey = typeof Schema_String.Type;

export const GrokMatch = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(512).annotate({ identifier: "GrokMatch" }),
  ),
);

export type GrokMatch = typeof Schema_String.Type;

export const Key = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128).annotate({ identifier: "Key" }),
  ),
);

export type Key = typeof Schema_String.Type;

export const ValueKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128).annotate({ identifier: "ValueKey" }),
  ),
);

export type ValueKey = typeof Schema_String.Type;

export const FlattenedElement = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("first"), Literal("last")]).annotate({
    identifier: "FlattenedElement",
  }),
);

export type FlattenedElement = "first" | "last";

export const ParserFieldDelimiter = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128).annotate({ identifier: "ParserFieldDelimiter" }),
  ),
);

export type ParserFieldDelimiter = typeof Schema_String.Type;

export const KeyValueDelimiter = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128).annotate({ identifier: "KeyValueDelimiter" }),
  ),
);

export type KeyValueDelimiter = typeof Schema_String.Type;

export const KeyPrefix = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128).annotate({ identifier: "KeyPrefix" }),
  ),
);

export type KeyPrefix = typeof Schema_String.Type;

export const NonMatchValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128).annotate({ identifier: "NonMatchValue" }),
  ),
);

export type NonMatchValue = typeof Schema_String.Type;

export const EventSource = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CloudTrail"),
    Literal("Route53Resolver"),
    Literal("VPCFlow"),
    Literal("EKSAudit"),
    Literal("AWSWAF"),
  ]).annotate({ identifier: "EventSource" }),
);

export type EventSource =
  | "CloudTrail"
  | "Route53Resolver"
  | "VPCFlow"
  | "EKSAudit"
  | "AWSWAF";

export const OCSFVersion = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("V1.1"), Literal("V1.5")]).annotate({
    identifier: "OCSFVersion",
  }),
);

export type OCSFVersion = "V1.1" | "V1.5";

export const MappingVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(10),
    schemaPattern_26.annotate({ identifier: "MappingVersion" }),
  ),
);

export type MappingVersion = typeof Schema_String.Type;

export const TokenString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(isMinLength(1).annotate({ identifier: "TokenString" })),
);

export type TokenString = typeof Schema_String.Type;

export const Enumerations = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Number.annotate({ format: "int64", default: 0 }).check(isInt()),
  ).check(
    isPropertyNames(Schema_String.check(isMinLength(1))).annotate({
      identifier: "Enumerations",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Enumerations = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_Number.Type>
>;

export const InferredTokenName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1).annotate({ identifier: "InferredTokenName" }),
  ),
);

export type InferredTokenName = typeof Schema_String.Type;

export const EntityKeyAttributesValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(512).annotate({ identifier: "EntityKeyAttributesValue" }),
  ),
);

export type EntityKeyAttributesValue = typeof Schema_String.Type;

export const EntityAttributesValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(512).annotate({ identifier: "EntityAttributesValue" }),
  ),
);

export type EntityAttributesValue = typeof Schema_String.Type;

export const DimensionsValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(255).annotate({ identifier: "DimensionsValue" }),
  ),
);

export type DimensionsValue = typeof Schema_String.Type;

export const HttpHeaderValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1024),
    schemaPattern_27.annotate({ identifier: "HttpHeaderValue" }),
  ),
);

export type HttpHeaderValue = typeof Schema_String.Type;

export const OpenSearchDataSourceName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256),
    schemaPattern.annotate({ identifier: "OpenSearchDataSourceName" }),
  ),
);

export type OpenSearchDataSourceName = typeof Schema_String.Type;

export const OpenSearchApplicationEndpoint = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1024),
      schemaPattern_28.annotate({
        identifier: "OpenSearchApplicationEndpoint",
      }),
    ),
);

export type OpenSearchApplicationEndpoint = typeof Schema_String.Type;

export const OpenSearchApplicationId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256),
    schemaPattern.annotate({ identifier: "OpenSearchApplicationId" }),
  ),
);

export type OpenSearchApplicationId = typeof Schema_String.Type;

export const OpenSearchCollectionEndpoint = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1024),
      schemaPattern_28.annotate({ identifier: "OpenSearchCollectionEndpoint" }),
    ),
);

export type OpenSearchCollectionEndpoint = typeof Schema_String.Type;

export const OpenSearchWorkspaceId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256),
    schemaPattern.annotate({ identifier: "OpenSearchWorkspaceId" }),
  ),
);

export type OpenSearchWorkspaceId = typeof Schema_String.Type;

export const OpenSearchPolicyName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256),
    schemaPattern.annotate({ identifier: "OpenSearchPolicyName" }),
  ),
);

export type OpenSearchPolicyName = typeof Schema_String.Type;

export const AddKeyValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256).annotate({ identifier: "AddKeyValue" }),
  ),
);

export type AddKeyValue = typeof Schema_String.Type;

export const RenameTo = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128).annotate({ identifier: "RenameTo" }),
  ),
);

export type RenameTo = typeof Schema_String.Type;

export const SplitStringDelimiter = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128).annotate({ identifier: "SplitStringDelimiter" }),
  ),
);

export type SplitStringDelimiter = typeof Schema_String.Type;

export const FromKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128).annotate({ identifier: "FromKey" }),
  ),
);

export type FromKey = typeof Schema_String.Type;

export const ToKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128).annotate({ identifier: "ToKey" }),
  ),
);

export type ToKey = typeof Schema_String.Type;

export const Type = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("boolean"),
    Literal("integer"),
    Literal("double"),
    Literal("string"),
  ]).annotate({ identifier: "Type" }),
);

export type Type = "boolean" | "integer" | "double" | "string";

export const HttpHeaderName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_24.annotate({ identifier: "HttpHeaderName" }),
  ),
);

export type HttpHeaderName = typeof Schema_String.Type;

export const SecretArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(20),
    isMaxCodePoints(2048),
    schemaPattern_29.annotate({ identifier: "SecretArn" }),
  ),
);

export type SecretArn = typeof Schema_String.Type;

export const HttpBasicUsername = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256),
    schemaPattern_30.annotate({ identifier: "HttpBasicUsername" }),
  ),
);

export type HttpBasicUsername = typeof Schema_String.Type;

export const OpenSearchResourceStatusType = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("ACTIVE"), Literal("NOT_FOUND"), Literal("ERROR")]).annotate(
      { identifier: "OpenSearchResourceStatusType" },
    ),
);

export type OpenSearchResourceStatusType = "ACTIVE" | "NOT_FOUND" | "ERROR";

export const IntegrationStatusMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1).annotate({ identifier: "IntegrationStatusMessage" }),
  ),
);

export type IntegrationStatusMessage = typeof Schema_String.Type;

export const DeleteLogGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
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
  Struct({
    logGroupName: LogGroupName,
    retentionInDays: Schema_Number.annotate({ format: "int32" }).check(isInt()),
  }),
);

export type PutRetentionPolicyRequest = {
  readonly logGroupName: LogGroupName;
  readonly retentionInDays: typeof Schema_Number.Type;
};

export const AssociateKmsKeyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    logGroupName: optionalKey(LogGroupName),
    kmsKeyId: KmsKeyId,
    resourceIdentifier: optionalKey(ResourceIdentifier),
  }),
);

export type AssociateKmsKeyRequest = {
  readonly logGroupName?: LogGroupName;
  readonly kmsKeyId: KmsKeyId;
  readonly resourceIdentifier?: ResourceIdentifier;
};

export const DisassociateKmsKeyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    logGroupName: optionalKey(LogGroupName),
    resourceIdentifier: optionalKey(ResourceIdentifier),
  }),
);

export type DisassociateKmsKeyRequest = {
  readonly logGroupName?: LogGroupName;
  readonly resourceIdentifier?: ResourceIdentifier;
};

export const AssociateSourceToS3TableIntegrationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      integrationArn: Schema_String,
      dataSource: DataSource,
    }),
  );

export type AssociateSourceToS3TableIntegrationRequest = {
  readonly integrationArn: typeof Schema_String.Type;
  readonly dataSource: DataSource;
};

export const AssociateSourceToS3TableIntegrationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      identifier: optionalKey(S3TableIntegrationSourceIdentifier),
    }),
  );

export type AssociateSourceToS3TableIntegrationResponse = {
  readonly identifier?: S3TableIntegrationSourceIdentifier;
};

export const DisassociateSourceFromS3TableIntegrationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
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
  Struct({
    taskId: ExportTaskId,
  }),
);

export type CancelExportTaskRequest = {
  readonly taskId: ExportTaskId;
};

export const CreateExportTaskResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    taskId: optionalKey(ExportTaskId),
  }),
);

export type CreateExportTaskResponse = {
  readonly taskId?: ExportTaskId;
};

export const CancelImportTaskRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    importId: ImportId,
  }),
);

export type CancelImportTaskRequest = {
  readonly importId: ImportId;
};

export const CreateImportTaskResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    importId: optionalKey(ImportId),
    importDestinationArn: optionalKey(Schema_String),
    creationTime: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }),
);

export type CreateImportTaskResponse = {
  readonly importId?: ImportId;
  readonly importDestinationArn?: typeof Schema_String.Type;
  readonly creationTime?: typeof Schema_Number.Type;
};

export const CancelImportTaskResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    importId: optionalKey(ImportId),
    importStatistics: optionalKey(ImportStatistics),
    importStatus: optionalKey(ImportStatus),
    creationTime: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    lastUpdatedTime: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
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
  readonly creationTime?: typeof Schema_Number.Type;
  readonly lastUpdatedTime?: typeof Schema_Number.Type;
};

export const DeleteDeliverySourceRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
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
  Struct({
    name: optionalKey(FieldHeader),
    mandatory: optionalKey(Schema_Boolean),
  }).annotate({ identifier: "RecordField" }),
);

export type RecordField = {
  readonly name?: FieldHeader;
  readonly mandatory?: typeof Schema_Boolean.Type;
};

export const CreateLogStreamRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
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
  Struct({
    logStreamName: optionalKey(LogStreamName),
    searchedCompletely: optionalKey(Schema_Boolean),
  }).annotate({ identifier: "SearchedLogStream" }),
);

export type SearchedLogStream = {
  readonly logStreamName?: LogStreamName;
  readonly searchedCompletely?: typeof Schema_Boolean.Type;
};

export const CreateExportTaskRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    taskName: optionalKey(ExportTaskName),
    logGroupName: LogGroupName,
    logStreamNamePrefix: optionalKey(LogStreamName),
    from: Schema_Number.annotate({ format: "int64" }).check(
      isInt(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    to: Schema_Number.annotate({ format: "int64" }).check(
      isInt(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    destination: ExportDestinationBucket,
    destinationPrefix: optionalKey(Schema_String),
  }),
);

export type CreateExportTaskRequest = {
  readonly taskName?: ExportTaskName;
  readonly logGroupName: LogGroupName;
  readonly logStreamNamePrefix?: LogStreamName;
  readonly from: typeof Schema_Number.Type;
  readonly to: typeof Schema_Number.Type;
  readonly destination: ExportDestinationBucket;
  readonly destinationPrefix?: typeof Schema_String.Type;
};

export const CreateImportTaskRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    importSourceArn: Schema_String,
    importRoleArn: RoleArn,
    importFilter: optionalKey(ImportFilter),
  }),
);

export type CreateImportTaskRequest = {
  readonly importSourceArn: typeof Schema_String.Type;
  readonly importRoleArn: RoleArn;
  readonly importFilter?: ImportFilter;
};

export const Import = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    importId: optionalKey(ImportId),
    importSourceArn: optionalKey(Schema_String),
    importStatus: optionalKey(ImportStatus),
    importDestinationArn: optionalKey(Schema_String),
    importStatistics: optionalKey(ImportStatistics),
    importFilter: optionalKey(ImportFilter),
    creationTime: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    lastUpdatedTime: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    errorMessage: optionalKey(Schema_String),
  }).annotate({ identifier: "Import" }),
);

export type Import = {
  readonly importId?: ImportId;
  readonly importSourceArn?: typeof Schema_String.Type;
  readonly importStatus?: ImportStatus;
  readonly importDestinationArn?: typeof Schema_String.Type;
  readonly importStatistics?: ImportStatistics;
  readonly importFilter?: ImportFilter;
  readonly creationTime?: typeof Schema_Number.Type;
  readonly lastUpdatedTime?: typeof Schema_Number.Type;
  readonly errorMessage?: typeof Schema_String.Type;
};

export const CreateLogAnomalyDetectorResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      anomalyDetectorArn: optionalKey(AnomalyDetectorArn),
    }),
  );

export type CreateLogAnomalyDetectorResponse = {
  readonly anomalyDetectorArn?: AnomalyDetectorArn;
};

export const DeleteLogAnomalyDetectorRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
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
    Struct({
      anomalyDetectorArn: AnomalyDetectorArn,
      evaluationFrequency: optionalKey(EvaluationFrequency),
      filterPattern: optionalKey(FilterPattern),
      anomalyVisibilityTime: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          isInt(),
          isGreaterThanOrEqualTo(7).annotate({
            expected: "a value greater than or equal to 7",
          }),
          isLessThanOrEqualTo(90).annotate({
            expected: "a value less than or equal to 90",
          }),
        ),
      ),
      enabled: Schema_Boolean,
    }),
);

export type UpdateLogAnomalyDetectorRequest = {
  readonly anomalyDetectorArn: AnomalyDetectorArn;
  readonly evaluationFrequency?: EvaluationFrequency;
  readonly filterPattern?: FilterPattern;
  readonly anomalyVisibilityTime?: typeof Schema_Number.Type;
  readonly enabled: typeof Schema_Boolean.Type;
};

export const LogGroupSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    logGroupName: optionalKey(LogGroupName),
    logGroupArn: optionalKey(Schema_String),
    logGroupClass: optionalKey(LogGroupClass),
  }).annotate({ identifier: "LogGroupSummary" }),
);

export type LogGroupSummary = {
  readonly logGroupName?: LogGroupName;
  readonly logGroupArn?: typeof Schema_String.Type;
  readonly logGroupClass?: LogGroupClass;
};

export const LookupTable = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    lookupTableArn: optionalKey(Schema_String),
    lookupTableName: optionalKey(LookupTableName),
    description: optionalKey(LookupTableDescription),
    tableFields: optionalKey(Schema_Array(Schema_String)),
    recordsCount: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    sizeBytes: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    lastUpdatedTime: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    kmsKeyId: optionalKey(KmsKeyId),
  }).annotate({ identifier: "LookupTable" }),
);

export type LookupTable = {
  readonly lookupTableArn?: typeof Schema_String.Type;
  readonly lookupTableName?: LookupTableName;
  readonly description?: LookupTableDescription;
  readonly tableFields?: ReadonlyArray<typeof Schema_String.Type>;
  readonly recordsCount?: typeof Schema_Number.Type;
  readonly sizeBytes?: typeof Schema_Number.Type;
  readonly lastUpdatedTime?: typeof Schema_Number.Type;
  readonly kmsKeyId?: KmsKeyId;
};

export const GetLookupTableResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    lookupTableArn: optionalKey(Schema_String),
    lookupTableName: optionalKey(LookupTableName),
    description: optionalKey(LookupTableDescription),
    tableBody: optionalKey(TableBody),
    sizeBytes: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    lastUpdatedTime: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    kmsKeyId: optionalKey(KmsKeyId),
  }),
);

export type GetLookupTableResponse = {
  readonly lookupTableArn?: typeof Schema_String.Type;
  readonly lookupTableName?: LookupTableName;
  readonly description?: LookupTableDescription;
  readonly tableBody?: TableBody;
  readonly sizeBytes?: typeof Schema_Number.Type;
  readonly lastUpdatedTime?: typeof Schema_Number.Type;
  readonly kmsKeyId?: KmsKeyId;
};

export const DeleteQueryDefinitionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      queryDefinitionId: QueryId,
    }),
);

export type DeleteQueryDefinitionRequest = {
  readonly queryDefinitionId: QueryId;
};

export const PutQueryDefinitionResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    queryDefinitionId: optionalKey(QueryId),
  }),
);

export type PutQueryDefinitionResponse = {
  readonly queryDefinitionId?: QueryId;
};

export const StartQueryResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    queryId: optionalKey(QueryId),
  }),
);

export type StartQueryResponse = {
  readonly queryId?: QueryId;
};

export const StopQueryRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    queryId: QueryId,
  }),
);

export type StopQueryRequest = {
  readonly queryId: QueryId;
};

export const UpdateLookupTableRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    lookupTableArn: Schema_String,
    description: optionalKey(LookupTableDescription),
    tableBody: optionalKey(TableBody),
    queryId: optionalKey(QueryId),
    kmsKeyId: optionalKey(KmsKeyId),
  }),
);

export type UpdateLookupTableRequest = {
  readonly lookupTableArn: typeof Schema_String.Type;
  readonly description?: LookupTableDescription;
  readonly tableBody?: TableBody;
  readonly queryId?: QueryId;
  readonly kmsKeyId?: KmsKeyId;
};

export const DeleteDataProtectionPolicyRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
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
    Struct({
      logGroupIdentifier: optionalKey(LogGroupIdentifier),
      policyDocument: optionalKey(Schema_String),
      lastUpdatedTime: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    }),
);

export type GetDataProtectionPolicyResponse = {
  readonly logGroupIdentifier?: LogGroupIdentifier;
  readonly policyDocument?: typeof Schema_String.Type;
  readonly lastUpdatedTime?: typeof Schema_Number.Type;
};

export const GetLogGroupFieldsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    logGroupName: optionalKey(LogGroupName),
    time: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    logGroupIdentifier: optionalKey(LogGroupIdentifier),
  }),
);

export type GetLogGroupFieldsRequest = {
  readonly logGroupName?: LogGroupName;
  readonly time?: typeof Schema_Number.Type;
  readonly logGroupIdentifier?: LogGroupIdentifier;
};

export const GetTransformerRequest = DeleteDataProtectionPolicyRequest;

export type GetTransformerRequest = {
  readonly logGroupIdentifier: LogGroupIdentifier;
};

export const PutBearerTokenAuthenticationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      logGroupIdentifier: LogGroupIdentifier,
      bearerTokenAuthenticationEnabled: Schema_Boolean,
    }),
  );

export type PutBearerTokenAuthenticationRequest = {
  readonly logGroupIdentifier: LogGroupIdentifier;
  readonly bearerTokenAuthenticationEnabled: typeof Schema_Boolean.Type;
};

export const PutDataProtectionPolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      logGroupIdentifier: LogGroupIdentifier,
      policyDocument: Schema_String,
    }),
);

export type PutDataProtectionPolicyRequest = {
  readonly logGroupIdentifier: LogGroupIdentifier;
  readonly policyDocument: typeof Schema_String.Type;
};

export const PutDataProtectionPolicyResponse = GetDataProtectionPolicyResponse;

export type PutDataProtectionPolicyResponse = {
  readonly logGroupIdentifier?: LogGroupIdentifier;
  readonly policyDocument?: typeof Schema_String.Type;
  readonly lastUpdatedTime?: typeof Schema_Number.Type;
};

export const PutLogGroupDeletionProtectionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      logGroupIdentifier: LogGroupIdentifier,
      deletionProtectionEnabled: Schema_Boolean,
    }),
  );

export type PutLogGroupDeletionProtectionRequest = {
  readonly logGroupIdentifier: LogGroupIdentifier;
  readonly deletionProtectionEnabled: typeof Schema_Boolean.Type;
};

export const StartLiveTailRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    logGroupIdentifiers: Schema_Array(LogGroupIdentifier).check(
      isMinLength(1),
      isMaxLength(10),
    ),
    logStreamNames: optionalKey(
      Schema_Array(LogStreamName).check(isMinLength(1), isMaxLength(100)),
    ),
    logStreamNamePrefixes: optionalKey(
      Schema_Array(LogStreamName).check(isMinLength(1), isMaxLength(100)),
    ),
    logEventFilterPattern: optionalKey(FilterPattern),
  }),
);

export type StartLiveTailRequest = {
  readonly logGroupIdentifiers: ReadonlyArray<LogGroupIdentifier>;
  readonly logStreamNames?: ReadonlyArray<LogStreamName>;
  readonly logStreamNamePrefixes?: ReadonlyArray<LogStreamName>;
  readonly logEventFilterPattern?: FilterPattern;
};

export const StartQueryRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    queryLanguage: optionalKey(QueryLanguage),
    logGroupName: optionalKey(LogGroupName),
    logGroupNames: optionalKey(Schema_Array(LogGroupName)),
    logGroupIdentifiers: optionalKey(Schema_Array(LogGroupIdentifier)),
    startTime: Schema_Number.annotate({ format: "int64" }).check(
      isInt(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    endTime: Schema_Number.annotate({ format: "int64" }).check(
      isInt(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    queryString: QueryString,
    limit: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(100000).annotate({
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
  readonly startTime: typeof Schema_Number.Type;
  readonly endTime: typeof Schema_Number.Type;
  readonly queryString: QueryString;
  readonly limit?: typeof Schema_Number.Type;
};

export const CreateScheduledQueryResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      scheduledQueryArn: optionalKey(Schema_String),
      state: optionalKey(ScheduledQueryState),
    }),
);

export type CreateScheduledQueryResponse = {
  readonly scheduledQueryArn?: typeof Schema_String.Type;
  readonly state?: ScheduledQueryState;
};

export const DeleteAccountPolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    policyName: Schema_String,
    policyType: PolicyType,
    dryRun: optionalKey(Schema_Boolean.annotate({ default: false })),
  }),
);

export type DeleteAccountPolicyRequest = {
  readonly policyName: typeof Schema_String.Type;
  readonly policyType: PolicyType;
  readonly dryRun?: typeof Schema_Boolean.Type;
};

export const DeleteDeliveryRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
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
    Struct({
      name: DeliveryDestinationName,
    }),
  );

export type DeleteDeliveryDestinationRequest = {
  readonly name: DeliveryDestinationName;
};

export const DeleteDeliveryDestinationPolicyRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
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
  Struct({
    destinationName: DestinationName,
  }),
);

export type DeleteDestinationRequest = {
  readonly destinationName: DestinationName;
};

export const DeleteIntegrationRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    integrationName: IntegrationName,
    force: optionalKey(Schema_Boolean.annotate({ default: false })),
  }),
);

export type DeleteIntegrationRequest = {
  readonly integrationName: IntegrationName;
  readonly force?: typeof Schema_Boolean.Type;
};

export const GetIntegrationRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    integrationName: IntegrationName,
  }),
);

export type GetIntegrationRequest = {
  readonly integrationName: IntegrationName;
};

export const DeleteMetricFilterRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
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
    Struct({
      policyName: optionalKey(Schema_String),
      resourceArn: optionalKey(Schema_String),
      expectedRevisionId: optionalKey(ExpectedRevisionId),
    }),
);

export type DeleteResourcePolicyRequest = {
  readonly policyName?: typeof Schema_String.Type;
  readonly resourceArn?: typeof Schema_String.Type;
  readonly expectedRevisionId?: ExpectedRevisionId;
};

export const DeleteScheduledQueryRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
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
    Struct({
      logGroupIdentifier: LogGroupIdentifier,
      vpcEndpointId: optionalKey(VpcEndpointId),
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
    Struct({
      policyType: PolicyType,
      policyName: optionalKey(Schema_String),
      accountIdentifiers: optionalKey(
        Schema_Array(AccountId).check(isMinLength(0), isMaxLength(20)),
      ),
      nextToken: optionalKey(NextToken),
    }),
);

export type DescribeAccountPoliciesRequest = {
  readonly policyType: PolicyType;
  readonly policyName?: typeof Schema_String.Type;
  readonly accountIdentifiers?: ReadonlyArray<AccountId>;
  readonly nextToken?: NextToken;
};

export const DescribeDeliveriesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    nextToken: optionalKey(NextToken),
    limit: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(50).annotate({
          expected: "a value less than or equal to 50",
        }),
      ),
    ),
    deliverySourceNames: optionalKey(
      Schema_Array(DeliverySourceName).check(isMinLength(1), isMaxLength(20)),
    ),
  }),
);

export type DescribeDeliveriesRequest = {
  readonly nextToken?: NextToken;
  readonly limit?: typeof Schema_Number.Type;
  readonly deliverySourceNames?: ReadonlyArray<DeliverySourceName>;
};

export const DescribeDeliveryDestinationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      nextToken: optionalKey(NextToken),
      limit: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
      names: optionalKey(
        Schema_Array(DeliveryDestinationName).check(
          isMinLength(1),
          isMaxLength(20),
        ),
      ),
    }),
  );

export type DescribeDeliveryDestinationsRequest = {
  readonly nextToken?: NextToken;
  readonly limit?: typeof Schema_Number.Type;
  readonly names?: ReadonlyArray<DeliveryDestinationName>;
};

export const DescribeDeliverySourcesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      nextToken: optionalKey(NextToken),
      limit: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
      resourceArns: optionalKey(
        Schema_Array(Schema_String).check(isMinLength(1), isMaxLength(20)),
      ),
    }),
);

export type DescribeDeliverySourcesRequest = {
  readonly nextToken?: NextToken;
  readonly limit?: typeof Schema_Number.Type;
  readonly resourceArns?: ReadonlyArray<typeof Schema_String.Type>;
};

export const DescribeDestinationsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DestinationNamePrefix: optionalKey(DestinationName),
      nextToken: optionalKey(NextToken),
      limit: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
    }),
);

export type DescribeDestinationsRequest = {
  readonly DestinationNamePrefix?: DestinationName;
  readonly nextToken?: NextToken;
  readonly limit?: typeof Schema_Number.Type;
};

export const DescribeImportTaskBatchesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      importId: ImportId,
      batchImportStatus: optionalKey(Schema_Array(ImportStatus)),
      limit: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
      nextToken: optionalKey(NextToken),
    }),
  );

export type DescribeImportTaskBatchesRequest = {
  readonly importId: ImportId;
  readonly batchImportStatus?: ReadonlyArray<ImportStatus>;
  readonly limit?: typeof Schema_Number.Type;
  readonly nextToken?: NextToken;
};

export const DescribeImportTasksRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    importId: optionalKey(ImportId),
    importStatus: optionalKey(ImportStatus),
    importSourceArn: optionalKey(Schema_String),
    limit: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(50).annotate({
          expected: "a value less than or equal to 50",
        }),
      ),
    ),
    nextToken: optionalKey(NextToken),
  }),
);

export type DescribeImportTasksRequest = {
  readonly importId?: ImportId;
  readonly importStatus?: ImportStatus;
  readonly importSourceArn?: typeof Schema_String.Type;
  readonly limit?: typeof Schema_Number.Type;
  readonly nextToken?: NextToken;
};

export const DescribeIndexPoliciesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      logGroupIdentifiers: Schema_Array(LogGroupIdentifier).check(
        isMinLength(1),
        isMaxLength(1),
      ),
      nextToken: optionalKey(NextToken),
    }),
);

export type DescribeIndexPoliciesRequest = {
  readonly logGroupIdentifiers: ReadonlyArray<LogGroupIdentifier>;
  readonly nextToken?: NextToken;
};

export const DescribeLookupTablesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      lookupTableNamePrefix: optionalKey(LookupTableName),
      maxResults: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          isInt(),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      nextToken: optionalKey(NextToken),
    }),
);

export type DescribeLookupTablesRequest = {
  readonly lookupTableNamePrefix?: LookupTableName;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: NextToken;
};

export const DescribeSubscriptionFiltersRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      logGroupName: LogGroupName,
      filterNamePrefix: optionalKey(FilterName),
      nextToken: optionalKey(NextToken),
      limit: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(50).annotate({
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
  readonly limit?: typeof Schema_Number.Type;
};

export const FilterLogEventsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    logGroupName: optionalKey(LogGroupName),
    logGroupIdentifier: optionalKey(LogGroupIdentifier),
    logStreamNames: optionalKey(
      Schema_Array(LogStreamName).check(isMinLength(1), isMaxLength(100)),
    ),
    logStreamNamePrefix: optionalKey(LogStreamName),
    startTime: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    endTime: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    filterPattern: optionalKey(FilterPattern),
    nextToken: optionalKey(NextToken),
    limit: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(10000).annotate({
          expected: "a value less than or equal to 10000",
        }),
      ),
    ),
    startFromHead: optionalKey(Schema_Boolean),
    interleaved: optionalKey(Schema_Boolean),
    unmask: optionalKey(Schema_Boolean.annotate({ default: false })),
  }),
);

export type FilterLogEventsRequest = {
  readonly logGroupName?: LogGroupName;
  readonly logGroupIdentifier?: LogGroupIdentifier;
  readonly logStreamNames?: ReadonlyArray<LogStreamName>;
  readonly logStreamNamePrefix?: LogStreamName;
  readonly startTime?: typeof Schema_Number.Type;
  readonly endTime?: typeof Schema_Number.Type;
  readonly filterPattern?: FilterPattern;
  readonly nextToken?: NextToken;
  readonly limit?: typeof Schema_Number.Type;
  readonly startFromHead?: typeof Schema_Boolean.Type;
  readonly interleaved?: typeof Schema_Boolean.Type;
  readonly unmask?: typeof Schema_Boolean.Type;
};

export const GetLogEventsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    logGroupName: optionalKey(LogGroupName),
    logGroupIdentifier: optionalKey(LogGroupIdentifier),
    logStreamName: LogStreamName,
    startTime: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    endTime: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    nextToken: optionalKey(NextToken),
    limit: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(10000).annotate({
          expected: "a value less than or equal to 10000",
        }),
      ),
    ),
    startFromHead: optionalKey(Schema_Boolean),
    unmask: optionalKey(Schema_Boolean.annotate({ default: false })),
  }),
);

export type GetLogEventsRequest = {
  readonly logGroupName?: LogGroupName;
  readonly logGroupIdentifier?: LogGroupIdentifier;
  readonly logStreamName: LogStreamName;
  readonly startTime?: typeof Schema_Number.Type;
  readonly endTime?: typeof Schema_Number.Type;
  readonly nextToken?: NextToken;
  readonly limit?: typeof Schema_Number.Type;
  readonly startFromHead?: typeof Schema_Boolean.Type;
  readonly unmask?: typeof Schema_Boolean.Type;
};

export const ListLogAnomalyDetectorsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      filterLogGroupArn: optionalKey(LogGroupArn),
      limit: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
      nextToken: optionalKey(NextToken),
    }),
);

export type ListLogAnomalyDetectorsRequest = {
  readonly filterLogGroupArn?: LogGroupArn;
  readonly limit?: typeof Schema_Number.Type;
  readonly nextToken?: NextToken;
};

export const ListLogGroupsForQueryRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      queryId: QueryId,
      nextToken: optionalKey(NextToken),
      maxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(50).annotate({
            expected: "a value greater than or equal to 50",
          }),
          isLessThanOrEqualTo(500).annotate({
            expected: "a value less than or equal to 500",
          }),
        ),
      ),
    }),
);

export type ListLogGroupsForQueryRequest = {
  readonly queryId: QueryId;
  readonly nextToken?: NextToken;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListLogGroupsForQueryResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      logGroupIdentifiers: optionalKey(Schema_Array(LogGroupIdentifier)),
      nextToken: optionalKey(NextToken),
    }),
);

export type ListLogGroupsForQueryResponse = {
  readonly logGroupIdentifiers?: ReadonlyArray<LogGroupIdentifier>;
  readonly nextToken?: NextToken;
};

export const ListSourcesForS3TableIntegrationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      integrationArn: Schema_String,
      maxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      nextToken: optionalKey(NextToken),
    }),
  );

export type ListSourcesForS3TableIntegrationRequest = {
  readonly integrationArn: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: NextToken;
};

export const ListSyslogConfigurationsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      logGroupIdentifier: optionalKey(LogGroupIdentifier),
      vpcEndpointId: optionalKey(VpcEndpointId),
      nextToken: optionalKey(NextToken),
      maxResults: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(50).annotate({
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
  readonly maxResults?: typeof Schema_Number.Type;
};

export const DescribeConfigurationTemplatesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      service: optionalKey(Service),
      logTypes: optionalKey(
        Schema_Array(LogType).check(isMinLength(1), isMaxLength(10)),
      ),
      resourceTypes: optionalKey(
        Schema_Array(ResourceType).check(isMinLength(1), isMaxLength(10)),
      ),
      deliveryDestinationTypes: optionalKey(
        Schema_Array(DeliveryDestinationType).check(
          isMinLength(1),
          isMaxLength(4),
        ),
      ),
      nextToken: optionalKey(NextToken),
      limit: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(50).annotate({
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
  readonly limit?: typeof Schema_Number.Type;
};

export const DescribeExportTasksRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    taskId: optionalKey(ExportTaskId),
    statusCode: optionalKey(ExportTaskStatusCode),
    nextToken: optionalKey(NextToken),
    limit: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(50).annotate({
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
  readonly limit?: typeof Schema_Number.Type;
};

export const ExportTaskStatus = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    code: optionalKey(ExportTaskStatusCode),
    message: optionalKey(Schema_String),
  }).annotate({ identifier: "ExportTaskStatus" }),
);

export type ExportTaskStatus = {
  readonly code?: ExportTaskStatusCode;
  readonly message?: typeof Schema_String.Type;
};

export const DescribeFieldIndexesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      logGroupIdentifiers: Schema_Array(LogGroupIdentifier).check(
        isMinLength(1),
        isMaxLength(100),
      ),
      indexCategories: optionalKey(
        Schema_Array(IndexCategory).check(isMinLength(0), isMaxLength(4)),
      ),
      nextToken: optionalKey(NextToken),
    }),
);

export type DescribeFieldIndexesRequest = {
  readonly logGroupIdentifiers: ReadonlyArray<LogGroupIdentifier>;
  readonly indexCategories?: ReadonlyArray<IndexCategory>;
  readonly nextToken?: NextToken;
};

export const DescribeLogGroupsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accountIdentifiers: optionalKey(
      Schema_Array(AccountId).check(isMinLength(0), isMaxLength(20)),
    ),
    logGroupNamePrefix: optionalKey(LogGroupName),
    logGroupNamePattern: optionalKey(LogGroupNamePattern),
    nextToken: optionalKey(NextToken),
    limit: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(50).annotate({
          expected: "a value less than or equal to 50",
        }),
      ),
    ),
    includeLinkedAccounts: optionalKey(Schema_Boolean),
    logGroupClass: optionalKey(LogGroupClass),
    logGroupIdentifiers: optionalKey(
      Schema_Array(LogGroupIdentifier).check(isMinLength(1), isMaxLength(50)),
    ),
  }),
);

export type DescribeLogGroupsRequest = {
  readonly accountIdentifiers?: ReadonlyArray<AccountId>;
  readonly logGroupNamePrefix?: LogGroupName;
  readonly logGroupNamePattern?: LogGroupNamePattern;
  readonly nextToken?: NextToken;
  readonly limit?: typeof Schema_Number.Type;
  readonly includeLinkedAccounts?: typeof Schema_Boolean.Type;
  readonly logGroupClass?: LogGroupClass;
  readonly logGroupIdentifiers?: ReadonlyArray<LogGroupIdentifier>;
};

export const DescribeLogStreamsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    logGroupName: optionalKey(LogGroupName),
    logGroupIdentifier: optionalKey(LogGroupIdentifier),
    logStreamNamePrefix: optionalKey(LogStreamName),
    orderBy: optionalKey(OrderBy),
    descending: optionalKey(Schema_Boolean),
    nextToken: optionalKey(NextToken),
    limit: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(50).annotate({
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
  readonly descending?: typeof Schema_Boolean.Type;
  readonly nextToken?: NextToken;
  readonly limit?: typeof Schema_Number.Type;
};

export const DescribeMetricFiltersRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      logGroupName: optionalKey(LogGroupName),
      filterNamePrefix: optionalKey(FilterName),
      nextToken: optionalKey(NextToken),
      limit: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
      metricName: optionalKey(MetricName),
      metricNamespace: optionalKey(MetricNamespace),
    }),
);

export type DescribeMetricFiltersRequest = {
  readonly logGroupName?: LogGroupName;
  readonly filterNamePrefix?: FilterName;
  readonly nextToken?: NextToken;
  readonly limit?: typeof Schema_Number.Type;
  readonly metricName?: MetricName;
  readonly metricNamespace?: MetricNamespace;
};

export const DescribeQueriesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    logGroupName: optionalKey(LogGroupName),
    status: optionalKey(QueryStatus),
    maxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    nextToken: optionalKey(NextToken),
    queryLanguage: optionalKey(QueryLanguage),
  }),
);

export type DescribeQueriesRequest = {
  readonly logGroupName?: LogGroupName;
  readonly status?: QueryStatus;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: NextToken;
  readonly queryLanguage?: QueryLanguage;
};

export const DescribeQueryDefinitionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      queryLanguage: optionalKey(QueryLanguage),
      queryDefinitionNamePrefix: optionalKey(QueryDefinitionName),
      maxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      nextToken: optionalKey(NextToken),
    }),
);

export type DescribeQueryDefinitionsRequest = {
  readonly queryLanguage?: QueryLanguage;
  readonly queryDefinitionNamePrefix?: QueryDefinitionName;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: NextToken;
};

export const DescribeResourcePoliciesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      nextToken: optionalKey(NextToken),
      limit: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
      resourceArn: optionalKey(Schema_String),
      policyScope: optionalKey(PolicyScope),
    }),
);

export type DescribeResourcePoliciesRequest = {
  readonly nextToken?: NextToken;
  readonly limit?: typeof Schema_Number.Type;
  readonly resourceArn?: typeof Schema_String.Type;
  readonly policyScope?: PolicyScope;
};

export const PutIntegrationResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    integrationName: optionalKey(IntegrationName),
    integrationStatus: optionalKey(IntegrationStatus),
  }),
);

export type PutIntegrationResponse = {
  readonly integrationName?: IntegrationName;
  readonly integrationStatus?: IntegrationStatus;
};

export const IntegrationSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    integrationName: optionalKey(IntegrationName),
    integrationType: optionalKey(IntegrationType),
    integrationStatus: optionalKey(IntegrationStatus),
  }).annotate({ identifier: "IntegrationSummary" }),
);

export type IntegrationSummary = {
  readonly integrationName?: IntegrationName;
  readonly integrationType?: IntegrationType;
  readonly integrationStatus?: IntegrationStatus;
};

export const GetLogAnomalyDetectorResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      detectorName: optionalKey(DetectorName),
      logGroupArnList: optionalKey(Schema_Array(LogGroupArn)),
      evaluationFrequency: optionalKey(EvaluationFrequency),
      filterPattern: optionalKey(FilterPattern),
      anomalyDetectorStatus: optionalKey(AnomalyDetectorStatus),
      kmsKeyId: optionalKey(KmsKeyId),
      creationTimeStamp: optionalKey(
        Schema_Number.annotate({ format: "int64", default: 0 }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      lastModifiedTimeStamp: optionalKey(
        Schema_Number.annotate({ format: "int64", default: 0 }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      anomalyVisibilityTime: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          isInt(),
          isGreaterThanOrEqualTo(7).annotate({
            expected: "a value greater than or equal to 7",
          }),
          isLessThanOrEqualTo(90).annotate({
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
  readonly creationTimeStamp?: typeof Schema_Number.Type;
  readonly lastModifiedTimeStamp?: typeof Schema_Number.Type;
  readonly anomalyVisibilityTime?: typeof Schema_Number.Type;
};

export const AnomalyDetector = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    anomalyDetectorArn: optionalKey(AnomalyDetectorArn),
    detectorName: optionalKey(DetectorName),
    logGroupArnList: optionalKey(Schema_Array(LogGroupArn)),
    evaluationFrequency: optionalKey(EvaluationFrequency),
    filterPattern: optionalKey(FilterPattern),
    anomalyDetectorStatus: optionalKey(AnomalyDetectorStatus),
    kmsKeyId: optionalKey(KmsKeyId),
    creationTimeStamp: optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    lastModifiedTimeStamp: optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    anomalyVisibilityTime: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(7).annotate({
          expected: "a value greater than or equal to 7",
        }),
        isLessThanOrEqualTo(90).annotate({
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
  readonly creationTimeStamp?: typeof Schema_Number.Type;
  readonly lastModifiedTimeStamp?: typeof Schema_Number.Type;
  readonly anomalyVisibilityTime?: typeof Schema_Number.Type;
};

export const GetLogGroupFieldsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    logGroupFields: optionalKey(Schema_Array(LogGroupField)),
  }),
);

export type GetLogGroupFieldsResponse = {
  readonly logGroupFields?: ReadonlyArray<LogGroupField>;
};

export const GetLogObjectRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    unmask: optionalKey(Schema_Boolean.annotate({ default: false })),
    logObjectPointer: LogObjectPointer,
  }),
);

export type GetLogObjectRequest = {
  readonly unmask?: typeof Schema_Boolean.Type;
  readonly logObjectPointer: LogObjectPointer;
};

export const GetLogRecordResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    logRecord: optionalKey(LogRecord),
  }),
);

export type GetLogRecordResponse = {
  readonly logRecord?: LogRecord;
};

export const GetQueryResultsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    queryId: QueryId,
    nextToken: optionalKey(GetQueryResultsNextToken),
    maxItems: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(10000).annotate({
          expected: "a value less than or equal to 10000",
        }),
      ),
    ),
  }),
);

export type GetQueryResultsRequest = {
  readonly queryId: QueryId;
  readonly nextToken?: GetQueryResultsNextToken;
  readonly maxItems?: typeof Schema_Number.Type;
};

export const GetQueryResultsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    queryLanguage: optionalKey(QueryLanguage),
    results: optionalKey(Schema_Array(Schema_Array(ResultField))),
    statistics: optionalKey(QueryStatistics),
    status: optionalKey(QueryStatus),
    encryptionKey: optionalKey(EncryptionKey),
    nextToken: optionalKey(GetQueryResultsNextToken),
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
    Struct({
      maxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      nextToken: optionalKey(NextToken),
      state: optionalKey(ScheduledQueryState),
      scheduleType: optionalKey(ScheduleType),
    }),
);

export type ListScheduledQueriesRequest = {
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: NextToken;
  readonly state?: ScheduledQueryState;
  readonly scheduleType?: ScheduleType;
};

export const GetScheduledQueryHistoryRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      identifier: ScheduledQueryIdentifier,
      startTime: Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
      endTime: Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
      executionStatuses: optionalKey(Schema_Array(ExecutionStatus)),
      maxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      nextToken: optionalKey(NextToken),
    }),
);

export type GetScheduledQueryHistoryRequest = {
  readonly identifier: ScheduledQueryIdentifier;
  readonly startTime: typeof Schema_Number.Type;
  readonly endTime: typeof Schema_Number.Type;
  readonly executionStatuses?: ReadonlyArray<ExecutionStatus>;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: NextToken;
};

export const GetStorageTierPolicyResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      storageTier: optionalKey(StorageTier),
      lastUpdatedTime: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    }),
);

export type GetStorageTierPolicyResponse = {
  readonly storageTier?: StorageTier;
  readonly lastUpdatedTime?: typeof Schema_Number.Type;
};

export const PutStorageTierPolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      storageTier: StorageTier,
    }),
);

export type PutStorageTierPolicyRequest = {
  readonly storageTier: StorageTier;
};

export const PutStorageTierPolicyResponse = GetStorageTierPolicyResponse;

export type PutStorageTierPolicyResponse = {
  readonly storageTier?: StorageTier;
  readonly lastUpdatedTime?: typeof Schema_Number.Type;
};

export const ListAggregateLogGroupSummariesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      accountIdentifiers: optionalKey(
        Schema_Array(AccountId).check(isMinLength(0), isMaxLength(20)),
      ),
      includeLinkedAccounts: optionalKey(Schema_Boolean),
      logGroupClass: optionalKey(LogGroupClass),
      logGroupNamePattern: optionalKey(LogGroupNameRegexPattern),
      dataSources: optionalKey(
        Schema_Array(DataSourceFilter).check(isMinLength(1), isMaxLength(5)),
      ),
      groupBy: ListAggregateLogGroupSummariesGroupBy,
      nextToken: optionalKey(NextToken),
      limit: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
    }),
  );

export type ListAggregateLogGroupSummariesRequest = {
  readonly accountIdentifiers?: ReadonlyArray<AccountId>;
  readonly includeLinkedAccounts?: typeof Schema_Boolean.Type;
  readonly logGroupClass?: LogGroupClass;
  readonly logGroupNamePattern?: LogGroupNameRegexPattern;
  readonly dataSources?: ReadonlyArray<DataSourceFilter>;
  readonly groupBy: ListAggregateLogGroupSummariesGroupBy;
  readonly nextToken?: NextToken;
  readonly limit?: typeof Schema_Number.Type;
};

export const ListAnomaliesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    anomalyDetectorArn: optionalKey(AnomalyDetectorArn),
    suppressionState: optionalKey(SuppressionState),
    limit: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(50).annotate({
          expected: "a value less than or equal to 50",
        }),
      ),
    ),
    nextToken: optionalKey(NextToken),
  }),
);

export type ListAnomaliesRequest = {
  readonly anomalyDetectorArn?: AnomalyDetectorArn;
  readonly suppressionState?: SuppressionState;
  readonly limit?: typeof Schema_Number.Type;
  readonly nextToken?: NextToken;
};

export const ListIntegrationsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    integrationNamePrefix: optionalKey(IntegrationNamePrefix),
    integrationType: optionalKey(IntegrationType),
    integrationStatus: optionalKey(IntegrationStatus),
  }),
);

export type ListIntegrationsRequest = {
  readonly integrationNamePrefix?: IntegrationNamePrefix;
  readonly integrationType?: IntegrationType;
  readonly integrationStatus?: IntegrationStatus;
};

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: AmazonResourceName,
  }),
);

export type ListTagsForResourceRequest = {
  readonly resourceArn: AmazonResourceName;
};

export const TooManyTagsException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: optionalKey(Schema_String),
    resourceName: optionalKey(AmazonResourceName),
  }),
);

export type TooManyTagsException = {
  readonly message?: typeof Schema_String.Type;
  readonly resourceName?: AmazonResourceName;
};

export const PutAccountPolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    policyName: Schema_String,
    policyDocument: Schema_String,
    policyType: PolicyType,
    scope: optionalKey(Scope),
    selectionCriteria: optionalKey(Schema_String),
    dryRun: optionalKey(Schema_Boolean.annotate({ default: false })),
  }),
);

export type PutAccountPolicyRequest = {
  readonly policyName: typeof Schema_String.Type;
  readonly policyDocument: typeof Schema_String.Type;
  readonly policyType: PolicyType;
  readonly scope?: Scope;
  readonly selectionCriteria?: typeof Schema_String.Type;
  readonly dryRun?: typeof Schema_Boolean.Type;
};

export const AccountPolicy = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    policyName: optionalKey(Schema_String),
    policyDocument: optionalKey(Schema_String),
    lastUpdatedTime: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    policyType: optionalKey(PolicyType),
    scope: optionalKey(Scope),
    selectionCriteria: optionalKey(Schema_String),
    accountId: optionalKey(AccountId),
  }).annotate({ identifier: "AccountPolicy" }),
);

export type AccountPolicy = {
  readonly policyName?: typeof Schema_String.Type;
  readonly policyDocument?: typeof Schema_String.Type;
  readonly lastUpdatedTime?: typeof Schema_Number.Type;
  readonly policyType?: PolicyType;
  readonly scope?: Scope;
  readonly selectionCriteria?: typeof Schema_String.Type;
  readonly accountId?: AccountId;
};

export const PutDeliveryDestinationPolicyRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      deliveryDestinationName: DeliveryDestinationName,
      deliveryDestinationPolicy: DeliveryDestinationPolicy,
    }),
  );

export type PutDeliveryDestinationPolicyRequest = {
  readonly deliveryDestinationName: DeliveryDestinationName;
  readonly deliveryDestinationPolicy: DeliveryDestinationPolicy;
};

export const Policy = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    deliveryDestinationPolicy: optionalKey(DeliveryDestinationPolicy),
  }).annotate({ identifier: "Policy" }),
);

export type Policy = {
  readonly deliveryDestinationPolicy?: DeliveryDestinationPolicy;
};

export const PutDestinationPolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      destinationName: DestinationName,
      accessPolicy: AccessPolicy,
      forceUpdate: optionalKey(Schema_Boolean),
    }),
);

export type PutDestinationPolicyRequest = {
  readonly destinationName: DestinationName;
  readonly accessPolicy: AccessPolicy;
  readonly forceUpdate?: typeof Schema_Boolean.Type;
};

export const Destination = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    destinationName: optionalKey(DestinationName),
    targetArn: optionalKey(TargetArn),
    roleArn: optionalKey(RoleArn),
    accessPolicy: optionalKey(AccessPolicy),
    arn: optionalKey(Schema_String),
    creationTime: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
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
  readonly arn?: typeof Schema_String.Type;
  readonly creationTime?: typeof Schema_Number.Type;
};

export const PutIndexPolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    logGroupIdentifier: LogGroupIdentifier,
    policyDocument: PolicyDocument,
  }),
);

export type PutIndexPolicyRequest = {
  readonly logGroupIdentifier: LogGroupIdentifier;
  readonly policyDocument: PolicyDocument;
};

export const PutResourcePolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    policyName: optionalKey(Schema_String),
    policyDocument: optionalKey(PolicyDocument),
    resourceArn: optionalKey(Schema_String),
    expectedRevisionId: optionalKey(ExpectedRevisionId),
  }),
);

export type PutResourcePolicyRequest = {
  readonly policyName?: typeof Schema_String.Type;
  readonly policyDocument?: PolicyDocument;
  readonly resourceArn?: typeof Schema_String.Type;
  readonly expectedRevisionId?: ExpectedRevisionId;
};

export const ResourcePolicy = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    policyName: optionalKey(Schema_String),
    policyDocument: optionalKey(PolicyDocument),
    lastUpdatedTime: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    policyScope: optionalKey(PolicyScope),
    resourceArn: optionalKey(Schema_String),
    revisionId: optionalKey(ExpectedRevisionId),
  }).annotate({ identifier: "ResourcePolicy" }),
);

export type ResourcePolicy = {
  readonly policyName?: typeof Schema_String.Type;
  readonly policyDocument?: PolicyDocument;
  readonly lastUpdatedTime?: typeof Schema_Number.Type;
  readonly policyScope?: PolicyScope;
  readonly resourceArn?: typeof Schema_String.Type;
  readonly revisionId?: ExpectedRevisionId;
};

export const DataAlreadyAcceptedException = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      expectedSequenceToken: optionalKey(SequenceToken),
      message: optionalKey(Schema_String),
    }),
);

export type DataAlreadyAcceptedException = {
  readonly expectedSequenceToken?: SequenceToken;
  readonly message?: typeof Schema_String.Type;
};

export const InvalidSequenceTokenException = DataAlreadyAcceptedException;

export type InvalidSequenceTokenException = {
  readonly expectedSequenceToken?: SequenceToken;
  readonly message?: typeof Schema_String.Type;
};

export const LogStream = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    logStreamName: optionalKey(LogStreamName),
    creationTime: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    firstEventTimestamp: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    lastEventTimestamp: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    lastIngestionTime: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    uploadSequenceToken: optionalKey(SequenceToken),
    arn: optionalKey(Schema_String),
    storedBytes: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }).annotate({ identifier: "LogStream" }),
);

export type LogStream = {
  readonly logStreamName?: LogStreamName;
  readonly creationTime?: typeof Schema_Number.Type;
  readonly firstEventTimestamp?: typeof Schema_Number.Type;
  readonly lastEventTimestamp?: typeof Schema_Number.Type;
  readonly lastIngestionTime?: typeof Schema_Number.Type;
  readonly uploadSequenceToken?: SequenceToken;
  readonly arn?: typeof Schema_String.Type;
  readonly storedBytes?: typeof Schema_Number.Type;
};

export const TestMetricFilterRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    filterPattern: FilterPattern,
    logEventMessages: Schema_Array(EventMessage).check(
      isMinLength(1),
      isMaxLength(50),
    ),
  }),
);

export type TestMetricFilterRequest = {
  readonly filterPattern: FilterPattern;
  readonly logEventMessages: ReadonlyArray<EventMessage>;
};

export const FilteredLogEvent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    logStreamName: optionalKey(LogStreamName),
    timestamp: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    message: optionalKey(EventMessage),
    ingestionTime: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    eventId: optionalKey(Schema_String),
  }).annotate({ identifier: "FilteredLogEvent" }),
);

export type FilteredLogEvent = {
  readonly logStreamName?: LogStreamName;
  readonly timestamp?: typeof Schema_Number.Type;
  readonly message?: EventMessage;
  readonly ingestionTime?: typeof Schema_Number.Type;
  readonly eventId?: typeof Schema_String.Type;
};

export const OutputLogEvent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    timestamp: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    message: optionalKey(EventMessage),
    ingestionTime: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }).annotate({ identifier: "OutputLogEvent" }),
);

export type OutputLogEvent = {
  readonly timestamp?: typeof Schema_Number.Type;
  readonly message?: EventMessage;
  readonly ingestionTime?: typeof Schema_Number.Type;
};

export const InputLogEvent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    timestamp: Schema_Number.annotate({ format: "int64" }).check(
      isInt(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    message: EventMessage,
  }).annotate({ identifier: "InputLogEvent" }),
);

export type InputLogEvent = {
  readonly timestamp: typeof Schema_Number.Type;
  readonly message: EventMessage;
};

export const LogEvent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    timestamp: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    message: optionalKey(EventMessage),
  }).annotate({ identifier: "LogEvent" }),
);

export type LogEvent = {
  readonly timestamp?: typeof Schema_Number.Type;
  readonly message?: EventMessage;
};

export const LiveTailSessionLogEvent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    logStreamName: optionalKey(LogStreamName),
    logGroupIdentifier: optionalKey(LogGroupIdentifier),
    message: optionalKey(EventMessage),
    timestamp: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    ingestionTime: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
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
  readonly timestamp?: typeof Schema_Number.Type;
  readonly ingestionTime?: typeof Schema_Number.Type;
};

export const UntagLogGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    logGroupName: LogGroupName,
    tags: Schema_Array(TagKey).check(isMinLength(1)),
  }),
);

export type UntagLogGroupRequest = {
  readonly logGroupName: LogGroupName;
  readonly tags: ReadonlyArray<TagKey>;
};

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: AmazonResourceName,
    tagKeys: Schema_Array(TagKey).check(isMinLength(0), isMaxLength(50)),
  }),
);

export type UntagResourceRequest = {
  readonly resourceArn: AmazonResourceName;
  readonly tagKeys: ReadonlyArray<TagKey>;
};

export const S3DeliveryConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    suffixPath: optionalKey(DeliverySuffixPath),
    enableHiveCompatiblePath: optionalKey(Schema_Boolean),
  }).annotate({ identifier: "S3DeliveryConfiguration" }),
);

export type S3DeliveryConfiguration = {
  readonly suffixPath?: DeliverySuffixPath;
  readonly enableHiveCompatiblePath?: typeof Schema_Boolean.Type;
};

export const Tags = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, TagValue).check(
    isMinProperties(1).annotate({ expected: "a value with at least 1 entry" }),
    isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_5,
      ),
    ).annotate({
      identifier: "Tags",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Tags = Readonly<Record<typeof Schema_String.Type, TagValue>>;

export const FieldIndex = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    logGroupIdentifier: optionalKey(LogGroupIdentifier),
    fieldIndexName: optionalKey(FieldIndexName),
    lastScanTime: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    firstEventTime: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    lastEventTime: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    type: optionalKey(IndexType),
    indexCategory: optionalKey(IndexCategory),
  }).annotate({ identifier: "FieldIndex" }),
);

export type FieldIndex = {
  readonly logGroupIdentifier?: LogGroupIdentifier;
  readonly fieldIndexName?: FieldIndexName;
  readonly lastScanTime?: typeof Schema_Number.Type;
  readonly firstEventTime?: typeof Schema_Number.Type;
  readonly lastEventTime?: typeof Schema_Number.Type;
  readonly type?: IndexType;
  readonly indexCategory?: IndexCategory;
};

export const ImportBatch = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    batchId: BatchId,
    status: ImportStatus,
    errorMessage: optionalKey(Schema_String),
  }).annotate({ identifier: "ImportBatch" }),
);

export type ImportBatch = {
  readonly batchId: BatchId;
  readonly status: ImportStatus;
  readonly errorMessage?: typeof Schema_String.Type;
};

export const IndexPolicy = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    logGroupIdentifier: optionalKey(LogGroupIdentifier),
    lastUpdateTime: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    policyDocument: optionalKey(PolicyDocument),
    policyName: optionalKey(Schema_String),
    source: optionalKey(IndexSource),
  }).annotate({ identifier: "IndexPolicy" }),
);

export type IndexPolicy = {
  readonly logGroupIdentifier?: LogGroupIdentifier;
  readonly lastUpdateTime?: typeof Schema_Number.Type;
  readonly policyDocument?: PolicyDocument;
  readonly policyName?: typeof Schema_String.Type;
  readonly source?: IndexSource;
};

export const LogGroup = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    logGroupName: optionalKey(LogGroupName),
    creationTime: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    retentionInDays: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    metricFilterCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    arn: optionalKey(Schema_String),
    storedBytes: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    kmsKeyId: optionalKey(KmsKeyId),
    dataProtectionStatus: optionalKey(DataProtectionStatus),
    inheritedProperties: optionalKey(Schema_Array(InheritedProperty)),
    logGroupClass: optionalKey(LogGroupClass),
    logGroupArn: optionalKey(Schema_String),
    deletionProtectionEnabled: optionalKey(Schema_Boolean),
    bearerTokenAuthenticationEnabled: optionalKey(Schema_Boolean),
    retentionPolicyName: optionalKey(Schema_String),
  }).annotate({ identifier: "LogGroup" }),
);

export type LogGroup = {
  readonly logGroupName?: LogGroupName;
  readonly creationTime?: typeof Schema_Number.Type;
  readonly retentionInDays?: typeof Schema_Number.Type;
  readonly metricFilterCount?: typeof Schema_Number.Type;
  readonly arn?: typeof Schema_String.Type;
  readonly storedBytes?: typeof Schema_Number.Type;
  readonly kmsKeyId?: KmsKeyId;
  readonly dataProtectionStatus?: DataProtectionStatus;
  readonly inheritedProperties?: ReadonlyArray<InheritedProperty>;
  readonly logGroupClass?: LogGroupClass;
  readonly logGroupArn?: typeof Schema_String.Type;
  readonly deletionProtectionEnabled?: typeof Schema_Boolean.Type;
  readonly bearerTokenAuthenticationEnabled?: typeof Schema_Boolean.Type;
  readonly retentionPolicyName?: typeof Schema_String.Type;
};

export const QueryInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    queryLanguage: optionalKey(QueryLanguage),
    queryId: optionalKey(QueryId),
    queryString: optionalKey(QueryString),
    status: optionalKey(QueryStatus),
    createTime: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    logGroupName: optionalKey(LogGroupName),
    queryDuration: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
    bytesScanned: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    userIdentity: optionalKey(UserIdentity),
  }).annotate({ identifier: "QueryInfo" }),
);

export type QueryInfo = {
  readonly queryLanguage?: QueryLanguage;
  readonly queryId?: QueryId;
  readonly queryString?: QueryString;
  readonly status?: QueryStatus;
  readonly createTime?: typeof Schema_Number.Type;
  readonly logGroupName?: LogGroupName;
  readonly queryDuration?: typeof Schema_Number.Type;
  readonly bytesScanned?: typeof Schema_Number.Type;
  readonly userIdentity?: UserIdentity;
};

export const LogFieldsListItem: Codec<LogFieldsListItem> =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      logFieldName: optionalKey(LogFieldName),
      logFieldType: optionalKey(LogFieldType),
    }).annotate({ identifier: "LogFieldsListItem" }),
  );

export type LogFieldsListItem = {
  readonly logFieldName?: LogFieldName;
  readonly logFieldType?: LogFieldType;
};

export const AggregateLogGroupSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    logGroupCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    groupingIdentifiers: optionalKey(Schema_Array(GroupingIdentifier)),
  }).annotate({ identifier: "AggregateLogGroupSummary" }),
);

export type AggregateLogGroupSummary = {
  readonly logGroupCount?: typeof Schema_Number.Type;
  readonly groupingIdentifiers?: ReadonlyArray<GroupingIdentifier>;
};

export const TagFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    key: TagFilterKey,
    values: optionalKey(
      Schema_Array(TagFilterValue).check(isMinLength(0), isMaxLength(5)),
    ),
  }).annotate({ identifier: "TagFilter" }),
);

export type TagFilter = {
  readonly key: TagFilterKey;
  readonly values?: ReadonlyArray<TagFilterValue>;
};

export const S3TableIntegrationSource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    identifier: optionalKey(S3TableIntegrationSourceIdentifier),
    dataSource: optionalKey(DataSource),
    status: optionalKey(S3TableIntegrationSourceStatus),
    statusReason: optionalKey(S3TableIntegrationSourceStatusReason),
    createdTimeStamp: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    parentSourceIdentifier: optionalKey(S3TableIntegrationSourceIdentifier),
  }).annotate({ identifier: "S3TableIntegrationSource" }),
);

export type S3TableIntegrationSource = {
  readonly identifier?: S3TableIntegrationSourceIdentifier;
  readonly dataSource?: DataSource;
  readonly status?: S3TableIntegrationSourceStatus;
  readonly statusReason?: S3TableIntegrationSourceStatusReason;
  readonly createdTimeStamp?: typeof Schema_Number.Type;
  readonly parentSourceIdentifier?: S3TableIntegrationSourceIdentifier;
};

export const SyslogConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    logGroupArn: optionalKey(LogGroupArn),
    sourceType: optionalKey(SyslogSourceType),
    vpcEndpointId: optionalKey(VpcEndpointId),
    createdAt: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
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
  readonly createdAt?: typeof Schema_Number.Type;
};

export const DeliverySourceConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(Schema_String, DeliverySourceConfigurationValue).check(
      isPropertyNames(
        Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      ).annotate({
        identifier: "DeliverySourceConfiguration",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type DeliverySourceConfiguration = Readonly<
  Record<typeof Schema_String.Type, DeliverySourceConfigurationValue>
>;

export const ResourceConfig = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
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
  Struct({
    errorType: EntityRejectionErrorType,
  }).annotate({ identifier: "RejectedEntityInfo" }),
);

export type RejectedEntityInfo = {
  readonly errorType: EntityRejectionErrorType;
};

export const QueryParameter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: QueryParameterName,
    defaultValue: optionalKey(QueryParameterDefaultValue),
    description: optionalKey(QueryParameterDescription),
  }).annotate({ identifier: "QueryParameter" }),
);

export type QueryParameter = {
  readonly name: QueryParameterName;
  readonly defaultValue?: QueryParameterDefaultValue;
  readonly description?: QueryParameterDescription;
};

export const QueryCompileError = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    location: optionalKey(QueryCompileErrorLocation),
    message: optionalKey(Schema_String),
  }).annotate({ identifier: "QueryCompileError" }),
);

export type QueryCompileError = {
  readonly location?: QueryCompileErrorLocation;
  readonly message?: typeof Schema_String.Type;
};

export const MetricFilterMatchRecord = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    eventNumber: optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(isInt()),
    ),
    eventMessage: optionalKey(EventMessage),
    extractedValues: optionalKey(ExtractedValues),
  }).annotate({ identifier: "MetricFilterMatchRecord" }),
);

export type MetricFilterMatchRecord = {
  readonly eventNumber?: typeof Schema_Number.Type;
  readonly eventMessage?: EventMessage;
  readonly extractedValues?: ExtractedValues;
};

export const TransformedLogRecord = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    eventNumber: optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(isInt()),
    ),
    eventMessage: optionalKey(EventMessage),
    transformedEventMessage: optionalKey(TransformedEventMessage),
  }).annotate({ identifier: "TransformedLogRecord" }),
);

export type TransformedLogRecord = {
  readonly eventNumber?: typeof Schema_Number.Type;
  readonly eventMessage?: EventMessage;
  readonly transformedEventMessage?: TransformedEventMessage;
};

export const SuppressionPeriod = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    value: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    suppressionUnit: optionalKey(SuppressionUnit),
  }).annotate({ identifier: "SuppressionPeriod" }),
);

export type SuppressionPeriod = {
  readonly value?: typeof Schema_Number.Type;
  readonly suppressionUnit?: SuppressionUnit;
};

export const LiveTailSessionStart = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    requestId: optionalKey(RequestId),
    sessionId: optionalKey(SessionId),
    logGroupIdentifiers: optionalKey(
      Schema_Array(LogGroupIdentifier).check(isMinLength(1), isMaxLength(10)),
    ),
    logStreamNames: optionalKey(
      Schema_Array(LogStreamName).check(isMinLength(1), isMaxLength(100)),
    ),
    logStreamNamePrefixes: optionalKey(
      Schema_Array(LogStreamName).check(isMinLength(1), isMaxLength(100)),
    ),
    logEventFilterPattern: optionalKey(FilterPattern),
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
  Struct({
    destinationIdentifier: S3Uri,
    roleArn: RoleArn,
    ownerAccountId: optionalKey(AccountId),
    kmsKeyId: optionalKey(KmsKeyId),
  }).annotate({ identifier: "S3Configuration" }),
);

export type S3Configuration = {
  readonly destinationIdentifier: S3Uri;
  readonly roleArn: RoleArn;
  readonly ownerAccountId?: AccountId;
  readonly kmsKeyId?: KmsKeyId;
};

export const LogGroupImpact = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    logGroupName: optionalKey(LogGroupName),
    currentRetention: optionalKey(RetentionValue),
    proposedRetention: optionalKey(RetentionValue),
    storedBytes: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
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
  readonly storedBytes?: typeof Schema_Number.Type;
};

export const DeliverySourceConfigurationSchema =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      keyName: DeliverySourceConfigurationSchemaField,
      valueType: DeliverySourceConfigurationSchemaValueType,
      defaultValue: DeliverySourceConfigurationSchemaField,
      supportedValues: optionalKey(
        Schema_Array(DeliverySourceConfigurationSchemaField),
      ),
      minValue: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      maxValue: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }).annotate({ identifier: "DeliverySourceConfigurationSchema" }),
  );

export type DeliverySourceConfigurationSchema = {
  readonly keyName: DeliverySourceConfigurationSchemaField;
  readonly valueType: DeliverySourceConfigurationSchemaValueType;
  readonly defaultValue: DeliverySourceConfigurationSchemaField;
  readonly supportedValues?: ReadonlyArray<DeliverySourceConfigurationSchemaField>;
  readonly minValue?: typeof Schema_Number.Type;
  readonly maxValue?: typeof Schema_Number.Type;
};

export const S3TablesIntegration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    datasourceName: optionalKey(S3TablesDatasourceName),
    datasourceType: optionalKey(S3TablesDatasourceType),
  }).annotate({ identifier: "S3TablesIntegration" }),
);

export type S3TablesIntegration = {
  readonly datasourceName?: S3TablesDatasourceName;
  readonly datasourceType?: S3TablesDatasourceType;
};

export const ScheduledQueryDestination = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    destinationType: optionalKey(ScheduledQueryDestinationType),
    destinationIdentifier: optionalKey(Schema_String),
    status: optionalKey(ActionStatus),
    processedIdentifier: optionalKey(Schema_String),
    errorMessage: optionalKey(Schema_String),
  }).annotate({ identifier: "ScheduledQueryDestination" }),
);

export type ScheduledQueryDestination = {
  readonly destinationType?: ScheduledQueryDestinationType;
  readonly destinationIdentifier?: typeof Schema_String.Type;
  readonly status?: ActionStatus;
  readonly processedIdentifier?: typeof Schema_String.Type;
  readonly errorMessage?: typeof Schema_String.Type;
};

export const ParseCloudfront = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    source: optionalKey(Source),
  }).annotate({ identifier: "ParseCloudfront" }),
);

export type ParseCloudfront = {
  readonly source?: Source;
};

export const ParseRoute53 = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    source: optionalKey(Source),
  }).annotate({ identifier: "ParseRoute53" }),
);

export type ParseRoute53 = {
  readonly source?: Source;
};

export const ParsePostgres = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    source: optionalKey(Source),
  }).annotate({ identifier: "ParsePostgres" }),
);

export type ParsePostgres = {
  readonly source?: Source;
};

export const ParseVPC = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    source: optionalKey(Source),
  }).annotate({ identifier: "ParseVPC" }),
);

export type ParseVPC = {
  readonly source?: Source;
};

export const ParseWAF = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    source: optionalKey(Source),
  }).annotate({ identifier: "ParseWAF" }),
);

export type ParseWAF = {
  readonly source?: Source;
};

export const CSV = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    quoteCharacter: optionalKey(QuoteCharacter),
    delimiter: optionalKey(Delimiter),
    columns: optionalKey(
      Schema_Array(Column).check(isMinLength(0), isMaxLength(100)),
    ),
    source: optionalKey(Source),
    destination: optionalKey(DestinationField),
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
  Struct({
    source: optionalKey(Source),
    destination: optionalKey(DestinationField),
  }).annotate({ identifier: "ParseJSON" }),
);

export type ParseJSON = {
  readonly source?: Source;
  readonly destination?: DestinationField;
};

export const CopyValueEntry = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    source: Source,
    target: Target,
    overwriteIfExists: optionalKey(Schema_Boolean.annotate({ default: false })),
  }).annotate({ identifier: "CopyValueEntry" }),
);

export type CopyValueEntry = {
  readonly source: Source;
  readonly target: Target;
  readonly overwriteIfExists?: typeof Schema_Boolean.Type;
};

export const MoveKeyEntry = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    source: Source,
    target: Target,
    overwriteIfExists: optionalKey(Schema_Boolean.annotate({ default: false })),
  }).annotate({ identifier: "MoveKeyEntry" }),
);

export type MoveKeyEntry = {
  readonly source: Source;
  readonly target: Target;
  readonly overwriteIfExists?: typeof Schema_Boolean.Type;
};

export const DateTimeConverter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    source: Source,
    target: Target,
    targetFormat: optionalKey(TargetFormat),
    matchPatterns: Schema_Array(MatchPattern).check(
      isMinLength(1),
      isMaxLength(5),
    ),
    sourceTimezone: optionalKey(SourceTimezone),
    targetTimezone: optionalKey(TargetTimezone),
    locale: optionalKey(Locale),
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
  Struct({
    withKeys: Schema_Array(WithKey).check(isMinLength(1), isMaxLength(5)),
  }).annotate({ identifier: "DeleteKeys" }),
);

export type DeleteKeys = {
  readonly withKeys: ReadonlyArray<WithKey>;
};

export const LowerCaseString = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    withKeys: Schema_Array(WithKey).check(isMinLength(1), isMaxLength(10)),
  }).annotate({ identifier: "LowerCaseString" }),
);

export type LowerCaseString = {
  readonly withKeys: ReadonlyArray<WithKey>;
};

export const TrimString = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    withKeys: Schema_Array(WithKey).check(isMinLength(1), isMaxLength(10)),
  }).annotate({ identifier: "TrimString" }),
);

export type TrimString = {
  readonly withKeys: ReadonlyArray<WithKey>;
};

export const UpperCaseString = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    withKeys: Schema_Array(WithKey).check(isMinLength(1), isMaxLength(10)),
  }).annotate({ identifier: "UpperCaseString" }),
);

export type UpperCaseString = {
  readonly withKeys: ReadonlyArray<WithKey>;
};

export const Grok = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    source: optionalKey(Source),
    match: GrokMatch,
  }).annotate({ identifier: "Grok" }),
);

export type Grok = {
  readonly source?: Source;
  readonly match: GrokMatch;
};

export const ListToMap = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    source: Source,
    key: Key,
    valueKey: optionalKey(ValueKey),
    target: optionalKey(Target),
    flatten: optionalKey(Schema_Boolean.annotate({ default: false })),
    flattenedElement: optionalKey(FlattenedElement),
  }).annotate({ identifier: "ListToMap" }),
);

export type ListToMap = {
  readonly source: Source;
  readonly key: Key;
  readonly valueKey?: ValueKey;
  readonly target?: Target;
  readonly flatten?: typeof Schema_Boolean.Type;
  readonly flattenedElement?: FlattenedElement;
};

export const ParseKeyValue = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    source: optionalKey(Source),
    destination: optionalKey(DestinationField),
    fieldDelimiter: optionalKey(ParserFieldDelimiter),
    keyValueDelimiter: optionalKey(KeyValueDelimiter),
    keyPrefix: optionalKey(KeyPrefix),
    nonMatchValue: optionalKey(NonMatchValue),
    overwriteIfExists: optionalKey(Schema_Boolean.annotate({ default: false })),
  }).annotate({ identifier: "ParseKeyValue" }),
);

export type ParseKeyValue = {
  readonly source?: Source;
  readonly destination?: DestinationField;
  readonly fieldDelimiter?: ParserFieldDelimiter;
  readonly keyValueDelimiter?: KeyValueDelimiter;
  readonly keyPrefix?: KeyPrefix;
  readonly nonMatchValue?: NonMatchValue;
  readonly overwriteIfExists?: typeof Schema_Boolean.Type;
};

export const ParseToOCSF = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    source: optionalKey(Source),
    eventSource: EventSource,
    ocsfVersion: OCSFVersion,
    mappingVersion: optionalKey(MappingVersion),
  }).annotate({ identifier: "ParseToOCSF" }),
);

export type ParseToOCSF = {
  readonly source?: Source;
  readonly eventSource: EventSource;
  readonly ocsfVersion: OCSFVersion;
  readonly mappingVersion?: MappingVersion;
};

export const PatternToken = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    dynamicTokenPosition: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    isDynamic: optionalKey(Schema_Boolean),
    tokenString: optionalKey(TokenString),
    enumerations: optionalKey(Enumerations),
    inferredTokenName: optionalKey(InferredTokenName),
  }).annotate({ identifier: "PatternToken" }),
);

export type PatternToken = {
  readonly dynamicTokenPosition?: typeof Schema_Number.Type;
  readonly isDynamic?: typeof Schema_Boolean.Type;
  readonly tokenString?: TokenString;
  readonly enumerations?: Enumerations;
  readonly inferredTokenName?: InferredTokenName;
};

export const EntityKeyAttributes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, EntityKeyAttributesValue).check(
    isMinProperties(2).annotate({
      expected: "a value with at least 2 entries",
    }),
    isMaxProperties(4).annotate({ expected: "a value with at most 4 entries" }),
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(32)),
    ).annotate({
      identifier: "EntityKeyAttributes",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type EntityKeyAttributes = Readonly<
  Record<typeof Schema_String.Type, EntityKeyAttributesValue>
>;

export const EntityAttributes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, EntityAttributesValue).check(
    isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    isMaxProperties(10).annotate({
      expected: "a value with at most 10 entries",
    }),
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    ).annotate({
      identifier: "EntityAttributes",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type EntityAttributes = Readonly<
  Record<typeof Schema_String.Type, EntityAttributesValue>
>;

export const Dimensions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, DimensionsValue).check(
    isPropertyNames(
      Schema_String.check(isMinCodePoints(0), isMaxCodePoints(255)),
    ).annotate({
      identifier: "Dimensions",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Dimensions = Readonly<
  Record<typeof Schema_String.Type, DimensionsValue>
>;

export const HttpHeaders = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, HttpHeaderValue).check(
    isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    isMaxProperties(20).annotate({
      expected: "a value with at most 20 entries",
    }),
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_24,
      ),
    ).annotate({
      identifier: "HttpHeaders",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type HttpHeaders = Readonly<
  Record<typeof Schema_String.Type, HttpHeaderValue>
>;

export const AddKeyEntry = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    key: Key,
    value: AddKeyValue,
    overwriteIfExists: optionalKey(Schema_Boolean.annotate({ default: false })),
  }).annotate({ identifier: "AddKeyEntry" }),
);

export type AddKeyEntry = {
  readonly key: Key;
  readonly value: AddKeyValue;
  readonly overwriteIfExists?: typeof Schema_Boolean.Type;
};

export const RenameKeyEntry = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    key: Key,
    renameTo: RenameTo,
    overwriteIfExists: optionalKey(Schema_Boolean.annotate({ default: false })),
  }).annotate({ identifier: "RenameKeyEntry" }),
);

export type RenameKeyEntry = {
  readonly key: Key;
  readonly renameTo: RenameTo;
  readonly overwriteIfExists?: typeof Schema_Boolean.Type;
};

export const SplitStringEntry = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    source: Source,
    delimiter: SplitStringDelimiter,
  }).annotate({ identifier: "SplitStringEntry" }),
);

export type SplitStringEntry = {
  readonly source: Source;
  readonly delimiter: SplitStringDelimiter;
};

export const SubstituteStringEntry = /* @__PURE__ */ initializeSchema(() =>
  Struct({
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
  Struct({
    key: Key,
    type: Type,
  }).annotate({ identifier: "TypeConverterEntry" }),
);

export type TypeConverterEntry = {
  readonly key: Key;
  readonly type: Type;
};

export const ApiKeyAuthentication = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    headerName: HttpHeaderName,
    secretArn: SecretArn,
  }).annotate({ identifier: "ApiKeyAuthentication" }),
);

export type ApiKeyAuthentication = {
  readonly headerName: HttpHeaderName;
  readonly secretArn: SecretArn;
};

export const BearerTokenAuthentication = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    secretArn: SecretArn,
  }).annotate({ identifier: "BearerTokenAuthentication" }),
);

export type BearerTokenAuthentication = {
  readonly secretArn: SecretArn;
};

export const HttpBasicAuthentication = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    username: HttpBasicUsername,
    secretArn: SecretArn,
  }).annotate({ identifier: "HttpBasicAuthentication" }),
);

export type HttpBasicAuthentication = {
  readonly username: HttpBasicUsername;
  readonly secretArn: SecretArn;
};

export const OpenSearchResourceStatus = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    status: optionalKey(OpenSearchResourceStatusType),
    statusMessage: optionalKey(IntegrationStatusMessage),
  }).annotate({ identifier: "OpenSearchResourceStatus" }),
);

export type OpenSearchResourceStatus = {
  readonly status?: OpenSearchResourceStatusType;
  readonly statusMessage?: IntegrationStatusMessage;
};

export const DescribeImportTasksResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      imports: optionalKey(Schema_Array(Import)),
      nextToken: optionalKey(NextToken),
    }),
);

export type DescribeImportTasksResponse = {
  readonly imports?: ReadonlyArray<Import>;
  readonly nextToken?: NextToken;
};

export const ListLogGroupsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    logGroups: optionalKey(Schema_Array(LogGroupSummary)),
    nextToken: optionalKey(NextToken),
  }),
);

export type ListLogGroupsResponse = {
  readonly logGroups?: ReadonlyArray<LogGroupSummary>;
  readonly nextToken?: NextToken;
};

export const DescribeLookupTablesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      lookupTables: optionalKey(Schema_Array(LookupTable)),
      nextToken: optionalKey(NextToken),
    }),
);

export type DescribeLookupTablesResponse = {
  readonly lookupTables?: ReadonlyArray<LookupTable>;
  readonly nextToken?: NextToken;
};

export const ExportTask = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    taskId: optionalKey(ExportTaskId),
    taskName: optionalKey(ExportTaskName),
    logGroupName: optionalKey(LogGroupName),
    from: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    to: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    destination: optionalKey(ExportDestinationBucket),
    destinationPrefix: optionalKey(Schema_String),
    status: optionalKey(ExportTaskStatus),
    executionInfo: optionalKey(ExportTaskExecutionInfo),
  }).annotate({ identifier: "ExportTask" }),
);

export type ExportTask = {
  readonly taskId?: ExportTaskId;
  readonly taskName?: ExportTaskName;
  readonly logGroupName?: LogGroupName;
  readonly from?: typeof Schema_Number.Type;
  readonly to?: typeof Schema_Number.Type;
  readonly destination?: ExportDestinationBucket;
  readonly destinationPrefix?: typeof Schema_String.Type;
  readonly status?: ExportTaskStatus;
  readonly executionInfo?: ExportTaskExecutionInfo;
};

export const ListIntegrationsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    integrationSummaries: optionalKey(Schema_Array(IntegrationSummary)),
  }),
);

export type ListIntegrationsResponse = {
  readonly integrationSummaries?: ReadonlyArray<IntegrationSummary>;
};

export const ListLogAnomalyDetectorsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      anomalyDetectors: optionalKey(Schema_Array(AnomalyDetector)),
      nextToken: optionalKey(NextToken),
    }),
);

export type ListLogAnomalyDetectorsResponse = {
  readonly anomalyDetectors?: ReadonlyArray<AnomalyDetector>;
  readonly nextToken?: NextToken;
};

export const DescribeAccountPoliciesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      accountPolicies: optionalKey(Schema_Array(AccountPolicy)),
      nextToken: optionalKey(NextToken),
    }),
);

export type DescribeAccountPoliciesResponse = {
  readonly accountPolicies?: ReadonlyArray<AccountPolicy>;
  readonly nextToken?: NextToken;
};

export const GetDeliveryDestinationPolicyResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      policy: optionalKey(Policy),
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
    Struct({
      destinations: optionalKey(Schema_Array(Destination)),
      nextToken: optionalKey(NextToken),
    }),
);

export type DescribeDestinationsResponse = {
  readonly destinations?: ReadonlyArray<Destination>;
  readonly nextToken?: NextToken;
};

export const PutDestinationResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    destination: optionalKey(Destination),
  }),
);

export type PutDestinationResponse = {
  readonly destination?: Destination;
};

export const DescribeResourcePoliciesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      resourcePolicies: optionalKey(Schema_Array(ResourcePolicy)),
      nextToken: optionalKey(NextToken),
    }),
  );

export type DescribeResourcePoliciesResponse = {
  readonly resourcePolicies?: ReadonlyArray<ResourcePolicy>;
  readonly nextToken?: NextToken;
};

export const PutResourcePolicyResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourcePolicy: optionalKey(ResourcePolicy),
    revisionId: optionalKey(ExpectedRevisionId),
  }),
);

export type PutResourcePolicyResponse = {
  readonly resourcePolicy?: ResourcePolicy;
  readonly revisionId?: ExpectedRevisionId;
};

export const DescribeLogStreamsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    logStreams: optionalKey(Schema_Array(LogStream)),
    nextToken: optionalKey(NextToken),
  }),
);

export type DescribeLogStreamsResponse = {
  readonly logStreams?: ReadonlyArray<LogStream>;
  readonly nextToken?: NextToken;
};

export const FilterLogEventsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    events: optionalKey(Schema_Array(FilteredLogEvent)),
    searchedLogStreams: optionalKey(Schema_Array(SearchedLogStream)),
    nextToken: optionalKey(NextToken),
  }),
);

export type FilterLogEventsResponse = {
  readonly events?: ReadonlyArray<FilteredLogEvent>;
  readonly searchedLogStreams?: ReadonlyArray<SearchedLogStream>;
  readonly nextToken?: NextToken;
};

export const GetLogEventsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    events: optionalKey(Schema_Array(OutputLogEvent)),
    nextForwardToken: optionalKey(NextToken),
    nextBackwardToken: optionalKey(NextToken),
  }),
);

export type GetLogEventsResponse = {
  readonly events?: ReadonlyArray<OutputLogEvent>;
  readonly nextForwardToken?: NextToken;
  readonly nextBackwardToken?: NextToken;
};

export const LiveTailSessionUpdate = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sessionMetadata: optionalKey(LiveTailSessionMetadata),
    sessionResults: optionalKey(Schema_Array(LiveTailSessionLogEvent)),
  }).annotate({ identifier: "LiveTailSessionUpdate" }),
);

export type LiveTailSessionUpdate = {
  readonly sessionMetadata?: LiveTailSessionMetadata;
  readonly sessionResults?: ReadonlyArray<LiveTailSessionLogEvent>;
};

export const UpdateDeliveryConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: DeliveryId,
      recordFields: optionalKey(
        Schema_Array(FieldHeader).check(isMinLength(0), isMaxLength(128)),
      ),
      fieldDelimiter: optionalKey(FieldDelimiter),
      s3DeliveryConfiguration: optionalKey(S3DeliveryConfiguration),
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
    Struct({
      recordFields: optionalKey(
        Schema_Array(FieldHeader).check(isMinLength(0), isMaxLength(128)),
      ),
      fieldDelimiter: optionalKey(FieldDelimiter),
      s3DeliveryConfiguration: optionalKey(S3DeliveryConfiguration),
    }).annotate({ identifier: "ConfigurationTemplateDeliveryConfigValues" }),
  );

export type ConfigurationTemplateDeliveryConfigValues = {
  readonly recordFields?: ReadonlyArray<FieldHeader>;
  readonly fieldDelimiter?: FieldDelimiter;
  readonly s3DeliveryConfiguration?: S3DeliveryConfiguration;
};

export const CreateDeliveryRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    deliverySourceName: DeliverySourceName,
    deliveryDestinationArn: Schema_String,
    recordFields: optionalKey(
      Schema_Array(FieldHeader).check(isMinLength(0), isMaxLength(128)),
    ),
    fieldDelimiter: optionalKey(FieldDelimiter),
    s3DeliveryConfiguration: optionalKey(S3DeliveryConfiguration),
    tags: optionalKey(Tags),
  }),
);

export type CreateDeliveryRequest = {
  readonly deliverySourceName: DeliverySourceName;
  readonly deliveryDestinationArn: typeof Schema_String.Type;
  readonly recordFields?: ReadonlyArray<FieldHeader>;
  readonly fieldDelimiter?: FieldDelimiter;
  readonly s3DeliveryConfiguration?: S3DeliveryConfiguration;
  readonly tags?: Tags;
};

export const CreateLogAnomalyDetectorRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      logGroupArnList: Schema_Array(LogGroupArn),
      detectorName: optionalKey(DetectorName),
      evaluationFrequency: optionalKey(EvaluationFrequency),
      filterPattern: optionalKey(FilterPattern),
      kmsKeyId: optionalKey(DetectorKmsKeyArn),
      anomalyVisibilityTime: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          isInt(),
          isGreaterThanOrEqualTo(7).annotate({
            expected: "a value greater than or equal to 7",
          }),
          isLessThanOrEqualTo(90).annotate({
            expected: "a value less than or equal to 90",
          }),
        ),
      ),
      tags: optionalKey(Tags),
    }),
);

export type CreateLogAnomalyDetectorRequest = {
  readonly logGroupArnList: ReadonlyArray<LogGroupArn>;
  readonly detectorName?: DetectorName;
  readonly evaluationFrequency?: EvaluationFrequency;
  readonly filterPattern?: FilterPattern;
  readonly kmsKeyId?: DetectorKmsKeyArn;
  readonly anomalyVisibilityTime?: typeof Schema_Number.Type;
  readonly tags?: Tags;
};

export const CreateLogGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    logGroupName: LogGroupName,
    kmsKeyId: optionalKey(KmsKeyId),
    tags: optionalKey(Tags),
    logGroupClass: optionalKey(LogGroupClass),
    deletionProtectionEnabled: optionalKey(Schema_Boolean),
  }),
);

export type CreateLogGroupRequest = {
  readonly logGroupName: LogGroupName;
  readonly kmsKeyId?: KmsKeyId;
  readonly tags?: Tags;
  readonly logGroupClass?: LogGroupClass;
  readonly deletionProtectionEnabled?: typeof Schema_Boolean.Type;
};

export const CreateLookupTableRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    lookupTableName: LookupTableName,
    description: optionalKey(LookupTableDescription),
    tableBody: optionalKey(TableBody),
    queryId: optionalKey(QueryId),
    kmsKeyId: optionalKey(KmsKeyId),
    tags: optionalKey(Tags),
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
    Struct({
      tags: optionalKey(Tags),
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
    Struct({
      name: DeliveryDestinationName,
      outputFormat: optionalKey(OutputFormat),
      deliveryDestinationConfiguration: optionalKey(
        DeliveryDestinationConfiguration,
      ),
      deliveryDestinationType: optionalKey(DeliveryDestinationType),
      roleArn: optionalKey(Schema_String),
      tags: optionalKey(Tags),
    }),
);

export type PutDeliveryDestinationRequest = {
  readonly name: DeliveryDestinationName;
  readonly outputFormat?: OutputFormat;
  readonly deliveryDestinationConfiguration?: DeliveryDestinationConfiguration;
  readonly deliveryDestinationType?: DeliveryDestinationType;
  readonly roleArn?: typeof Schema_String.Type;
  readonly tags?: Tags;
};

export const PutDestinationRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    destinationName: DestinationName,
    targetArn: TargetArn,
    roleArn: RoleArn,
    tags: optionalKey(Tags),
  }),
);

export type PutDestinationRequest = {
  readonly destinationName: DestinationName;
  readonly targetArn: TargetArn;
  readonly roleArn: RoleArn;
  readonly tags?: Tags;
};

export const TagLogGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    logGroupName: LogGroupName,
    tags: Tags,
  }),
);

export type TagLogGroupRequest = {
  readonly logGroupName: LogGroupName;
  readonly tags: Tags;
};

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: AmazonResourceName,
    tags: Tags,
  }),
);

export type TagResourceRequest = {
  readonly resourceArn: AmazonResourceName;
  readonly tags: Tags;
};

export const Delivery = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: optionalKey(DeliveryId),
    arn: optionalKey(Schema_String),
    deliverySourceName: optionalKey(DeliverySourceName),
    deliveryDestinationArn: optionalKey(Schema_String),
    deliveryDestinationType: optionalKey(DeliveryDestinationType),
    recordFields: optionalKey(
      Schema_Array(FieldHeader).check(isMinLength(0), isMaxLength(128)),
    ),
    fieldDelimiter: optionalKey(FieldDelimiter),
    s3DeliveryConfiguration: optionalKey(S3DeliveryConfiguration),
    tags: optionalKey(Tags),
  }).annotate({ identifier: "Delivery" }),
);

export type Delivery = {
  readonly id?: DeliveryId;
  readonly arn?: typeof Schema_String.Type;
  readonly deliverySourceName?: DeliverySourceName;
  readonly deliveryDestinationArn?: typeof Schema_String.Type;
  readonly deliveryDestinationType?: DeliveryDestinationType;
  readonly recordFields?: ReadonlyArray<FieldHeader>;
  readonly fieldDelimiter?: FieldDelimiter;
  readonly s3DeliveryConfiguration?: S3DeliveryConfiguration;
  readonly tags?: Tags;
};

export const DeliveryDestination = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(DeliveryDestinationName),
    arn: optionalKey(Schema_String),
    deliveryDestinationType: optionalKey(DeliveryDestinationType),
    outputFormat: optionalKey(OutputFormat),
    deliveryDestinationConfiguration: optionalKey(
      DeliveryDestinationConfiguration,
    ),
    roleArn: optionalKey(Schema_String),
    tags: optionalKey(Tags),
  }).annotate({ identifier: "DeliveryDestination" }),
);

export type DeliveryDestination = {
  readonly name?: DeliveryDestinationName;
  readonly arn?: typeof Schema_String.Type;
  readonly deliveryDestinationType?: DeliveryDestinationType;
  readonly outputFormat?: OutputFormat;
  readonly deliveryDestinationConfiguration?: DeliveryDestinationConfiguration;
  readonly roleArn?: typeof Schema_String.Type;
  readonly tags?: Tags;
};

export const LookupTableConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    tableName: LookupTableName,
    roleArn: RoleArn,
    description: optionalKey(LookupTableDescription),
    kmsKeyId: optionalKey(KmsKeyId),
    tags: optionalKey(Tags),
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
    Struct({
      fieldIndexes: optionalKey(Schema_Array(FieldIndex)),
      nextToken: optionalKey(NextToken),
    }),
);

export type DescribeFieldIndexesResponse = {
  readonly fieldIndexes?: ReadonlyArray<FieldIndex>;
  readonly nextToken?: NextToken;
};

export const DescribeImportTaskBatchesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      importSourceArn: optionalKey(Schema_String),
      importId: optionalKey(ImportId),
      importBatches: optionalKey(Schema_Array(ImportBatch)),
      nextToken: optionalKey(NextToken),
    }),
  );

export type DescribeImportTaskBatchesResponse = {
  readonly importSourceArn?: typeof Schema_String.Type;
  readonly importId?: ImportId;
  readonly importBatches?: ReadonlyArray<ImportBatch>;
  readonly nextToken?: NextToken;
};

export const DescribeIndexPoliciesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      indexPolicies: optionalKey(Schema_Array(IndexPolicy)),
      nextToken: optionalKey(NextToken),
    }),
);

export type DescribeIndexPoliciesResponse = {
  readonly indexPolicies?: ReadonlyArray<IndexPolicy>;
  readonly nextToken?: NextToken;
};

export const PutIndexPolicyResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    indexPolicy: optionalKey(IndexPolicy),
  }),
);

export type PutIndexPolicyResponse = {
  readonly indexPolicy?: IndexPolicy;
};

export const DescribeLogGroupsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    logGroups: optionalKey(Schema_Array(LogGroup)),
    nextToken: optionalKey(NextToken),
  }),
);

export type DescribeLogGroupsResponse = {
  readonly logGroups?: ReadonlyArray<LogGroup>;
  readonly nextToken?: NextToken;
};

export const DescribeQueriesResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    queries: optionalKey(Schema_Array(QueryInfo)),
    nextToken: optionalKey(NextToken),
  }),
);

export type DescribeQueriesResponse = {
  readonly queries?: ReadonlyArray<QueryInfo>;
  readonly nextToken?: NextToken;
};

export const GetLogFieldsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    logFields: optionalKey(Schema_Array(LogFieldsListItem)),
  }),
);

export type GetLogFieldsResponse = {
  readonly logFields?: ReadonlyArray<LogFieldsListItem>;
};

export const ListAggregateLogGroupSummariesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      aggregateLogGroupSummaries: optionalKey(
        Schema_Array(AggregateLogGroupSummary),
      ),
      nextToken: optionalKey(NextToken),
    }),
  );

export type ListAggregateLogGroupSummariesResponse = {
  readonly aggregateLogGroupSummaries?: ReadonlyArray<AggregateLogGroupSummary>;
  readonly nextToken?: NextToken;
};

export const ListLogGroupsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    logGroupNamePattern: optionalKey(LogGroupNameRegexPattern),
    logGroupClass: optionalKey(LogGroupClass),
    includeLinkedAccounts: optionalKey(Schema_Boolean),
    accountIdentifiers: optionalKey(
      Schema_Array(AccountId).check(isMinLength(0), isMaxLength(20)),
    ),
    nextToken: optionalKey(NextToken),
    limit: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    dataSources: optionalKey(
      Schema_Array(DataSourceFilter).check(isMinLength(1), isMaxLength(5)),
    ),
    fieldIndexNames: optionalKey(
      Schema_Array(FieldIndexName).check(isMinLength(1), isMaxLength(20)),
    ),
    logGroupTags: optionalKey(
      Schema_Array(TagFilter).check(isMinLength(1), isMaxLength(5)),
    ),
  }),
);

export type ListLogGroupsRequest = {
  readonly logGroupNamePattern?: LogGroupNameRegexPattern;
  readonly logGroupClass?: LogGroupClass;
  readonly includeLinkedAccounts?: typeof Schema_Boolean.Type;
  readonly accountIdentifiers?: ReadonlyArray<AccountId>;
  readonly nextToken?: NextToken;
  readonly limit?: typeof Schema_Number.Type;
  readonly dataSources?: ReadonlyArray<DataSourceFilter>;
  readonly fieldIndexNames?: ReadonlyArray<FieldIndexName>;
  readonly logGroupTags?: ReadonlyArray<TagFilter>;
};

export const ListSourcesForS3TableIntegrationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      sources: optionalKey(Schema_Array(S3TableIntegrationSource)),
      nextToken: optionalKey(NextToken),
    }),
  );

export type ListSourcesForS3TableIntegrationResponse = {
  readonly sources?: ReadonlyArray<S3TableIntegrationSource>;
  readonly nextToken?: NextToken;
};

export const ListSyslogConfigurationsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      syslogConfigurations: optionalKey(Schema_Array(SyslogConfiguration)),
      nextToken: optionalKey(NextToken),
    }),
  );

export type ListSyslogConfigurationsResponse = {
  readonly syslogConfigurations?: ReadonlyArray<SyslogConfiguration>;
  readonly nextToken?: NextToken;
};

export const PutDeliverySourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: DeliverySourceName,
    resourceArn: Schema_String,
    logType: LogType,
    tags: optionalKey(Tags),
    deliverySourceConfiguration: optionalKey(DeliverySourceConfiguration),
  }),
);

export type PutDeliverySourceRequest = {
  readonly name: DeliverySourceName;
  readonly resourceArn: typeof Schema_String.Type;
  readonly logType: LogType;
  readonly tags?: Tags;
  readonly deliverySourceConfiguration?: DeliverySourceConfiguration;
};

export const DeliverySource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(DeliverySourceName),
    arn: optionalKey(Schema_String),
    resourceArns: optionalKey(Schema_Array(Schema_String)),
    service: optionalKey(Service),
    logType: optionalKey(LogType),
    tags: optionalKey(Tags),
    deliverySourceConfiguration: optionalKey(DeliverySourceConfiguration),
    status: optionalKey(DeliverySourceStatus),
    statusReason: optionalKey(DeliverySourceStatusReason),
  }).annotate({ identifier: "DeliverySource" }),
);

export type DeliverySource = {
  readonly name?: DeliverySourceName;
  readonly arn?: typeof Schema_String.Type;
  readonly resourceArns?: ReadonlyArray<typeof Schema_String.Type>;
  readonly service?: Service;
  readonly logType?: LogType;
  readonly tags?: Tags;
  readonly deliverySourceConfiguration?: DeliverySourceConfiguration;
  readonly status?: DeliverySourceStatus;
  readonly statusReason?: DeliverySourceStatusReason;
};

export const PutIntegrationRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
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
  Struct({
    nextSequenceToken: optionalKey(SequenceToken),
    rejectedLogEventsInfo: optionalKey(RejectedLogEventsInfo),
    rejectedEntityInfo: optionalKey(RejectedEntityInfo),
  }),
);

export type PutLogEventsResponse = {
  readonly nextSequenceToken?: SequenceToken;
  readonly rejectedLogEventsInfo?: RejectedLogEventsInfo;
  readonly rejectedEntityInfo?: RejectedEntityInfo;
};

export const PutQueryDefinitionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    queryLanguage: optionalKey(QueryLanguage),
    name: QueryDefinitionName,
    queryDefinitionId: optionalKey(QueryId),
    logGroupNames: optionalKey(Schema_Array(LogGroupName)),
    queryString: QueryDefinitionString,
    clientToken: optionalKey(ClientToken),
    parameters: optionalKey(
      Schema_Array(QueryParameter).check(isMinLength(0), isMaxLength(20)),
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
  Struct({
    queryLanguage: optionalKey(QueryLanguage),
    queryDefinitionId: optionalKey(QueryId),
    name: optionalKey(QueryDefinitionName),
    queryString: optionalKey(QueryDefinitionString),
    lastModified: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    logGroupNames: optionalKey(Schema_Array(LogGroupName)),
    parameters: optionalKey(
      Schema_Array(QueryParameter).check(isMinLength(0), isMaxLength(20)),
    ),
  }).annotate({ identifier: "QueryDefinition" }),
);

export type QueryDefinition = {
  readonly queryLanguage?: QueryLanguage;
  readonly queryDefinitionId?: QueryId;
  readonly name?: QueryDefinitionName;
  readonly queryString?: QueryDefinitionString;
  readonly lastModified?: typeof Schema_Number.Type;
  readonly logGroupNames?: ReadonlyArray<LogGroupName>;
  readonly parameters?: ReadonlyArray<QueryParameter>;
};

export const MalformedQueryException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    queryCompileError: optionalKey(QueryCompileError),
    message: optionalKey(Schema_String),
  }),
);

export type MalformedQueryException = {
  readonly queryCompileError?: QueryCompileError;
  readonly message?: typeof Schema_String.Type;
};

export const TestMetricFilterResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    matches: optionalKey(Schema_Array(MetricFilterMatchRecord)),
  }),
);

export type TestMetricFilterResponse = {
  readonly matches?: ReadonlyArray<MetricFilterMatchRecord>;
};

export const TestTransformerResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    transformedLogs: optionalKey(Schema_Array(TransformedLogRecord)),
  }),
);

export type TestTransformerResponse = {
  readonly transformedLogs?: ReadonlyArray<TransformedLogRecord>;
};

export const UpdateAnomalyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    anomalyId: optionalKey(AnomalyId),
    patternId: optionalKey(PatternId),
    anomalyDetectorArn: AnomalyDetectorArn,
    suppressionType: optionalKey(SuppressionType),
    suppressionPeriod: optionalKey(SuppressionPeriod),
    baseline: optionalKey(Schema_Boolean),
  }),
);

export type UpdateAnomalyRequest = {
  readonly anomalyId?: AnomalyId;
  readonly patternId?: PatternId;
  readonly anomalyDetectorArn: AnomalyDetectorArn;
  readonly suppressionType?: SuppressionType;
  readonly suppressionPeriod?: SuppressionPeriod;
  readonly baseline?: typeof Schema_Boolean.Type;
};

export const DryRunResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    totalMatchedLogGroups: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    increasedRetentionLogGroupCount: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    decreasedRetentionLogGroupCount: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    unchangedRetentionLogGroupCount: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    failedAnalysisCount: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    topLogGroupsImpacted: optionalKey(Schema_Array(LogGroupImpact)),
  }).annotate({ identifier: "DryRunResult" }),
);

export type DryRunResult = {
  readonly totalMatchedLogGroups?: typeof Schema_Number.Type;
  readonly increasedRetentionLogGroupCount?: typeof Schema_Number.Type;
  readonly decreasedRetentionLogGroupCount?: typeof Schema_Number.Type;
  readonly unchangedRetentionLogGroupCount?: typeof Schema_Number.Type;
  readonly failedAnalysisCount?: typeof Schema_Number.Type;
  readonly topLogGroupsImpacted?: ReadonlyArray<LogGroupImpact>;
};

export const TriggerHistoryRecord = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    queryId: optionalKey(QueryId),
    executionStatus: optionalKey(ExecutionStatus),
    triggeredTimestamp: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    errorMessage: optionalKey(Schema_String),
    destinations: optionalKey(Schema_Array(ScheduledQueryDestination)),
  }).annotate({ identifier: "TriggerHistoryRecord" }),
);

export type TriggerHistoryRecord = {
  readonly queryId?: QueryId;
  readonly executionStatus?: ExecutionStatus;
  readonly triggeredTimestamp?: typeof Schema_Number.Type;
  readonly errorMessage?: typeof Schema_String.Type;
  readonly destinations?: ReadonlyArray<ScheduledQueryDestination>;
};

export const CopyValue = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    entries: Schema_Array(CopyValueEntry).check(isMinLength(1), isMaxLength(5)),
  }).annotate({ identifier: "CopyValue" }),
);

export type CopyValue = {
  readonly entries: ReadonlyArray<CopyValueEntry>;
};

export const MoveKeys = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    entries: Schema_Array(MoveKeyEntry).check(isMinLength(1), isMaxLength(5)),
  }).annotate({ identifier: "MoveKeys" }),
);

export type MoveKeys = {
  readonly entries: ReadonlyArray<MoveKeyEntry>;
};

export const Anomaly = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    anomalyId: AnomalyId,
    patternId: PatternId,
    anomalyDetectorArn: AnomalyDetectorArn,
    patternString: PatternString,
    patternRegex: optionalKey(PatternRegex),
    priority: optionalKey(Priority),
    firstSeen: Schema_Number.annotate({ format: "int64", default: 0 }).check(
      isInt(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    lastSeen: Schema_Number.annotate({ format: "int64", default: 0 }).check(
      isInt(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    description: Description,
    active: Schema_Boolean,
    state: State,
    histogram: Histogram,
    logSamples: Schema_Array(LogEvent),
    patternTokens: Schema_Array(PatternToken),
    logGroupArnList: Schema_Array(LogGroupArn),
    suppressed: optionalKey(Schema_Boolean),
    suppressedDate: optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    suppressedUntil: optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    isPatternLevelSuppression: optionalKey(Schema_Boolean),
  }).annotate({ identifier: "Anomaly" }),
);

export type Anomaly = {
  readonly anomalyId: AnomalyId;
  readonly patternId: PatternId;
  readonly anomalyDetectorArn: AnomalyDetectorArn;
  readonly patternString: PatternString;
  readonly patternRegex?: PatternRegex;
  readonly priority?: Priority;
  readonly firstSeen: typeof Schema_Number.Type;
  readonly lastSeen: typeof Schema_Number.Type;
  readonly description: Description;
  readonly active: typeof Schema_Boolean.Type;
  readonly state: State;
  readonly histogram: Histogram;
  readonly logSamples: ReadonlyArray<LogEvent>;
  readonly patternTokens: ReadonlyArray<PatternToken>;
  readonly logGroupArnList: ReadonlyArray<LogGroupArn>;
  readonly suppressed?: typeof Schema_Boolean.Type;
  readonly suppressedDate?: typeof Schema_Number.Type;
  readonly suppressedUntil?: typeof Schema_Number.Type;
  readonly isPatternLevelSuppression?: typeof Schema_Boolean.Type;
};

export const Entity = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    keyAttributes: optionalKey(EntityKeyAttributes),
    attributes: optionalKey(EntityAttributes),
  }).annotate({ identifier: "Entity" }),
);

export type Entity = {
  readonly keyAttributes?: EntityKeyAttributes;
  readonly attributes?: EntityAttributes;
};

export const MetricTransformation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    metricName: MetricName,
    metricNamespace: MetricNamespace,
    metricValue: MetricValue,
    defaultValue: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    dimensions: optionalKey(Dimensions),
    unit: optionalKey(StandardUnit),
  }).annotate({ identifier: "MetricTransformation" }),
);

export type MetricTransformation = {
  readonly metricName: MetricName;
  readonly metricNamespace: MetricNamespace;
  readonly metricValue: MetricValue;
  readonly defaultValue?: typeof Schema_Number.Type;
  readonly dimensions?: Dimensions;
  readonly unit?: StandardUnit;
};

export const AddKeys = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    entries: Schema_Array(AddKeyEntry).check(isMinLength(1), isMaxLength(5)),
  }).annotate({ identifier: "AddKeys" }),
);

export type AddKeys = {
  readonly entries: ReadonlyArray<AddKeyEntry>;
};

export const RenameKeys = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    entries: Schema_Array(RenameKeyEntry).check(isMinLength(1), isMaxLength(5)),
  }).annotate({ identifier: "RenameKeys" }),
);

export type RenameKeys = {
  readonly entries: ReadonlyArray<RenameKeyEntry>;
};

export const SplitString = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    entries: Schema_Array(SplitStringEntry).check(
      isMinLength(1),
      isMaxLength(10),
    ),
  }).annotate({ identifier: "SplitString" }),
);

export type SplitString = {
  readonly entries: ReadonlyArray<SplitStringEntry>;
};

export const SubstituteString = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    entries: Schema_Array(SubstituteStringEntry).check(
      isMinLength(1),
      isMaxLength(10),
    ),
  }).annotate({ identifier: "SubstituteString" }),
);

export type SubstituteString = {
  readonly entries: ReadonlyArray<SubstituteStringEntry>;
};

export const TypeConverter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    entries: Schema_Array(TypeConverterEntry).check(
      isMinLength(1),
      isMaxLength(5),
    ),
  }).annotate({ identifier: "TypeConverter" }),
);

export type TypeConverter = {
  readonly entries: ReadonlyArray<TypeConverterEntry>;
};

export const HttpAuthentication = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        apiKey: ApiKeyAuthentication,
      }).annotate({ title: "apiKey" }),
      Struct({
        bearerToken: BearerTokenAuthentication,
      }).annotate({ title: "bearerToken" }),
      Struct({
        httpBasic: HttpBasicAuthentication,
      }).annotate({ title: "httpBasic" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "HttpAuthentication" }),
);

export type HttpAuthentication =
  | {
      readonly apiKey: ApiKeyAuthentication;
    }
  | {
      readonly bearerToken: BearerTokenAuthentication;
    }
  | {
      readonly httpBasic: HttpBasicAuthentication;
    };

export const OpenSearchDataSource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    dataSourceName: optionalKey(OpenSearchDataSourceName),
    status: optionalKey(OpenSearchResourceStatus),
  }).annotate({ identifier: "OpenSearchDataSource" }),
);

export type OpenSearchDataSource = {
  readonly dataSourceName?: OpenSearchDataSourceName;
  readonly status?: OpenSearchResourceStatus;
};

export const OpenSearchApplication = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    applicationEndpoint: optionalKey(OpenSearchApplicationEndpoint),
    applicationArn: optionalKey(Schema_String),
    applicationId: optionalKey(OpenSearchApplicationId),
    status: optionalKey(OpenSearchResourceStatus),
  }).annotate({ identifier: "OpenSearchApplication" }),
);

export type OpenSearchApplication = {
  readonly applicationEndpoint?: OpenSearchApplicationEndpoint;
  readonly applicationArn?: typeof Schema_String.Type;
  readonly applicationId?: OpenSearchApplicationId;
  readonly status?: OpenSearchResourceStatus;
};

export const OpenSearchCollection = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    collectionEndpoint: optionalKey(OpenSearchCollectionEndpoint),
    collectionArn: optionalKey(Schema_String),
    status: optionalKey(OpenSearchResourceStatus),
  }).annotate({ identifier: "OpenSearchCollection" }),
);

export type OpenSearchCollection = {
  readonly collectionEndpoint?: OpenSearchCollectionEndpoint;
  readonly collectionArn?: typeof Schema_String.Type;
  readonly status?: OpenSearchResourceStatus;
};

export const OpenSearchWorkspace = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    workspaceId: optionalKey(OpenSearchWorkspaceId),
    status: optionalKey(OpenSearchResourceStatus),
  }).annotate({ identifier: "OpenSearchWorkspace" }),
);

export type OpenSearchWorkspace = {
  readonly workspaceId?: OpenSearchWorkspaceId;
  readonly status?: OpenSearchResourceStatus;
};

export const OpenSearchEncryptionPolicy = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    policyName: optionalKey(OpenSearchPolicyName),
    status: optionalKey(OpenSearchResourceStatus),
  }).annotate({ identifier: "OpenSearchEncryptionPolicy" }),
);

export type OpenSearchEncryptionPolicy = {
  readonly policyName?: OpenSearchPolicyName;
  readonly status?: OpenSearchResourceStatus;
};

export const OpenSearchNetworkPolicy = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    policyName: optionalKey(OpenSearchPolicyName),
    status: optionalKey(OpenSearchResourceStatus),
  }).annotate({ identifier: "OpenSearchNetworkPolicy" }),
);

export type OpenSearchNetworkPolicy = {
  readonly policyName?: OpenSearchPolicyName;
  readonly status?: OpenSearchResourceStatus;
};

export const OpenSearchDataAccessPolicy = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    policyName: optionalKey(OpenSearchPolicyName),
    status: optionalKey(OpenSearchResourceStatus),
  }).annotate({ identifier: "OpenSearchDataAccessPolicy" }),
);

export type OpenSearchDataAccessPolicy = {
  readonly policyName?: OpenSearchPolicyName;
  readonly status?: OpenSearchResourceStatus;
};

export const OpenSearchLifecyclePolicy = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    policyName: optionalKey(OpenSearchPolicyName),
    status: optionalKey(OpenSearchResourceStatus),
  }).annotate({ identifier: "OpenSearchLifecyclePolicy" }),
);

export type OpenSearchLifecyclePolicy = {
  readonly policyName?: OpenSearchPolicyName;
  readonly status?: OpenSearchResourceStatus;
};

export const DescribeExportTasksResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      exportTasks: optionalKey(Schema_Array(ExportTask)),
      nextToken: optionalKey(NextToken),
    }),
);

export type DescribeExportTasksResponse = {
  readonly exportTasks?: ReadonlyArray<ExportTask>;
  readonly nextToken?: NextToken;
};

export const ConfigurationTemplate = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    service: optionalKey(Service),
    logType: optionalKey(LogType),
    resourceType: optionalKey(ResourceType),
    deliveryDestinationType: optionalKey(DeliveryDestinationType),
    defaultDeliveryConfigValues: optionalKey(
      ConfigurationTemplateDeliveryConfigValues,
    ),
    allowedFields: optionalKey(Schema_Array(RecordField)),
    allowedOutputFormats: optionalKey(Schema_Array(OutputFormat)),
    allowedActionForAllowVendedLogsDeliveryForResource:
      optionalKey(Schema_String),
    allowedFieldDelimiters: optionalKey(Schema_Array(FieldDelimiter)),
    allowedSuffixPathFields: optionalKey(
      Schema_Array(FieldHeader).check(isMinLength(0), isMaxLength(128)),
    ),
    deliverySourceConfiguration: optionalKey(
      Schema_Array(DeliverySourceConfigurationSchema),
    ),
    s3TablesIntegration: optionalKey(S3TablesIntegration),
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
  readonly allowedActionForAllowVendedLogsDeliveryForResource?: typeof Schema_String.Type;
  readonly allowedFieldDelimiters?: ReadonlyArray<FieldDelimiter>;
  readonly allowedSuffixPathFields?: ReadonlyArray<FieldHeader>;
  readonly deliverySourceConfiguration?: ReadonlyArray<DeliverySourceConfigurationSchema>;
  readonly s3TablesIntegration?: S3TablesIntegration;
};

export const CreateDeliveryResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    delivery: optionalKey(Delivery),
  }),
);

export type CreateDeliveryResponse = {
  readonly delivery?: Delivery;
};

export const DescribeDeliveriesResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    deliveries: optionalKey(Schema_Array(Delivery)),
    nextToken: optionalKey(NextToken),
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
    Struct({
      deliveryDestinations: optionalKey(Schema_Array(DeliveryDestination)),
      nextToken: optionalKey(NextToken),
    }),
  );

export type DescribeDeliveryDestinationsResponse = {
  readonly deliveryDestinations?: ReadonlyArray<DeliveryDestination>;
  readonly nextToken?: NextToken;
};

export const GetDeliveryDestinationResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      deliveryDestination: optionalKey(DeliveryDestination),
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
  Struct({
    s3Configuration: optionalKey(S3Configuration),
    lookupTableConfiguration: optionalKey(LookupTableConfiguration),
  }).annotate({ identifier: "DestinationConfiguration" }),
);

export type DestinationConfiguration = {
  readonly s3Configuration?: S3Configuration;
  readonly lookupTableConfiguration?: LookupTableConfiguration;
};

export const DescribeDeliverySourcesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      deliverySources: optionalKey(Schema_Array(DeliverySource)),
      nextToken: optionalKey(NextToken),
    }),
);

export type DescribeDeliverySourcesResponse = {
  readonly deliverySources?: ReadonlyArray<DeliverySource>;
  readonly nextToken?: NextToken;
};

export const GetDeliverySourceResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    deliverySource: optionalKey(DeliverySource),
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
    Struct({
      queryDefinitions: optionalKey(Schema_Array(QueryDefinition)),
      nextToken: optionalKey(NextToken),
    }),
  );

export type DescribeQueryDefinitionsResponse = {
  readonly queryDefinitions?: ReadonlyArray<QueryDefinition>;
  readonly nextToken?: NextToken;
};

export const DeleteAccountPolicyResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      dryRunResult: optionalKey(DryRunResult),
    }),
);

export type DeleteAccountPolicyResponse = {
  readonly dryRunResult?: DryRunResult;
};

export const PutAccountPolicyResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accountPolicy: optionalKey(AccountPolicy),
    dryRunResult: optionalKey(DryRunResult),
  }),
);

export type PutAccountPolicyResponse = {
  readonly accountPolicy?: AccountPolicy;
  readonly dryRunResult?: DryRunResult;
};

export const GetScheduledQueryHistoryResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      name: optionalKey(ScheduledQueryName),
      scheduledQueryArn: optionalKey(Schema_String),
      triggerHistory: optionalKey(Schema_Array(TriggerHistoryRecord)),
      nextToken: optionalKey(NextToken),
    }),
  );

export type GetScheduledQueryHistoryResponse = {
  readonly name?: ScheduledQueryName;
  readonly scheduledQueryArn?: typeof Schema_String.Type;
  readonly triggerHistory?: ReadonlyArray<TriggerHistoryRecord>;
  readonly nextToken?: NextToken;
};

export const ListAnomaliesResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    anomalies: optionalKey(Schema_Array(Anomaly)),
    nextToken: optionalKey(NextToken),
  }),
);

export type ListAnomaliesResponse = {
  readonly anomalies?: ReadonlyArray<Anomaly>;
  readonly nextToken?: NextToken;
};

export const PutLogEventsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    logGroupName: LogGroupName,
    logStreamName: LogStreamName,
    logEvents: Schema_Array(InputLogEvent).check(
      isMinLength(1),
      isMaxLength(10000),
    ),
    sequenceToken: optionalKey(SequenceToken),
    entity: optionalKey(Entity),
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
  Struct({
    logGroupName: LogGroupName,
    filterName: FilterName,
    filterPattern: FilterPattern,
    metricTransformations: Schema_Array(MetricTransformation).check(
      isMinLength(1),
      isMaxLength(1),
    ),
    applyOnTransformedLogs: optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    fieldSelectionCriteria: optionalKey(FieldSelectionCriteria),
    emitSystemFieldDimensions: optionalKey(Schema_Array(Schema_String)),
  }),
);

export type PutMetricFilterRequest = {
  readonly logGroupName: LogGroupName;
  readonly filterName: FilterName;
  readonly filterPattern: FilterPattern;
  readonly metricTransformations: ReadonlyArray<MetricTransformation>;
  readonly applyOnTransformedLogs?: typeof Schema_Boolean.Type;
  readonly fieldSelectionCriteria?: FieldSelectionCriteria;
  readonly emitSystemFieldDimensions?: ReadonlyArray<typeof Schema_String.Type>;
};

export const MetricFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    filterName: optionalKey(FilterName),
    filterPattern: optionalKey(FilterPattern),
    metricTransformations: optionalKey(
      Schema_Array(MetricTransformation).check(isMinLength(1), isMaxLength(1)),
    ),
    creationTime: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    logGroupName: optionalKey(LogGroupName),
    applyOnTransformedLogs: optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    fieldSelectionCriteria: optionalKey(FieldSelectionCriteria),
    emitSystemFieldDimensions: optionalKey(Schema_Array(Schema_String)),
  }).annotate({ identifier: "MetricFilter" }),
);

export type MetricFilter = {
  readonly filterName?: FilterName;
  readonly filterPattern?: FilterPattern;
  readonly metricTransformations?: ReadonlyArray<MetricTransformation>;
  readonly creationTime?: typeof Schema_Number.Type;
  readonly logGroupName?: LogGroupName;
  readonly applyOnTransformedLogs?: typeof Schema_Boolean.Type;
  readonly fieldSelectionCriteria?: FieldSelectionCriteria;
  readonly emitSystemFieldDimensions?: ReadonlyArray<typeof Schema_String.Type>;
};

export const Processor = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    addKeys: optionalKey(AddKeys),
    copyValue: optionalKey(CopyValue),
    csv: optionalKey(CSV),
    dateTimeConverter: optionalKey(DateTimeConverter),
    deleteKeys: optionalKey(DeleteKeys),
    grok: optionalKey(Grok),
    listToMap: optionalKey(ListToMap),
    lowerCaseString: optionalKey(LowerCaseString),
    moveKeys: optionalKey(MoveKeys),
    parseCloudfront: optionalKey(ParseCloudfront),
    parseJSON: optionalKey(ParseJSON),
    parseKeyValue: optionalKey(ParseKeyValue),
    parseRoute53: optionalKey(ParseRoute53),
    parseToOCSF: optionalKey(ParseToOCSF),
    parsePostgres: optionalKey(ParsePostgres),
    parseVPC: optionalKey(ParseVPC),
    parseWAF: optionalKey(ParseWAF),
    renameKeys: optionalKey(RenameKeys),
    splitString: optionalKey(SplitString),
    substituteString: optionalKey(SubstituteString),
    trimString: optionalKey(TrimString),
    typeConverter: optionalKey(TypeConverter),
    upperCaseString: optionalKey(UpperCaseString),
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

export const OtlpDestinationConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      endpoint: optionalKey(HttpEndpointUrl),
      logsEndpoint: optionalKey(HttpEndpointUrl),
      tracesEndpoint: optionalKey(HttpEndpointUrl),
      maxPayloadSizeInBytes: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(65536).annotate({
            expected: "a value greater than or equal to 65536",
          }),
          isLessThanOrEqualTo(4194304).annotate({
            expected: "a value less than or equal to 4194304",
          }),
        ),
      ),
      headers: optionalKey(HttpHeaders),
      authentication: HttpAuthentication,
    }).annotate({ identifier: "OtlpDestinationConfiguration" }),
);

export type OtlpDestinationConfiguration = {
  readonly endpoint?: HttpEndpointUrl;
  readonly logsEndpoint?: HttpEndpointUrl;
  readonly tracesEndpoint?: HttpEndpointUrl;
  readonly maxPayloadSizeInBytes?: typeof Schema_Number.Type;
  readonly headers?: HttpHeaders;
  readonly authentication: HttpAuthentication;
};

export const OpenSearchIntegrationDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      dataSource: optionalKey(OpenSearchDataSource),
      application: optionalKey(OpenSearchApplication),
      collection: optionalKey(OpenSearchCollection),
      workspace: optionalKey(OpenSearchWorkspace),
      encryptionPolicy: optionalKey(OpenSearchEncryptionPolicy),
      networkPolicy: optionalKey(OpenSearchNetworkPolicy),
      accessPolicy: optionalKey(OpenSearchDataAccessPolicy),
      lifecyclePolicy: optionalKey(OpenSearchLifecyclePolicy),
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
    Struct({
      configurationTemplates: optionalKey(Schema_Array(ConfigurationTemplate)),
      nextToken: optionalKey(NextToken),
    }),
  );

export type DescribeConfigurationTemplatesResponse = {
  readonly configurationTemplates?: ReadonlyArray<ConfigurationTemplate>;
  readonly nextToken?: NextToken;
};

export const CreateScheduledQueryRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      name: ScheduledQueryName,
      description: optionalKey(ScheduledQueryDescription),
      queryLanguage: QueryLanguage,
      queryString: QueryString,
      logGroupIdentifiers: optionalKey(
        Schema_Array(LogGroupIdentifier).check(isMinLength(1), isMaxLength(50)),
      ),
      scheduleExpression: ScheduleExpression,
      timezone: optionalKey(ScheduleTimezone),
      startTimeOffset: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(isInt()),
      ),
      endTimeOffset: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(isInt()),
      ),
      destinationConfiguration: optionalKey(DestinationConfiguration),
      scheduleStartTime: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      scheduleEndTime: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      executionRoleArn: RoleArn,
      state: optionalKey(ScheduledQueryState),
      tags: optionalKey(Tags),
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
  readonly startTimeOffset?: typeof Schema_Number.Type;
  readonly endTimeOffset?: typeof Schema_Number.Type;
  readonly destinationConfiguration?: DestinationConfiguration;
  readonly scheduleStartTime?: typeof Schema_Number.Type;
  readonly scheduleEndTime?: typeof Schema_Number.Type;
  readonly executionRoleArn: RoleArn;
  readonly state?: ScheduledQueryState;
  readonly tags?: Tags;
};

export const GetScheduledQueryResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    scheduledQueryArn: optionalKey(Schema_String),
    name: optionalKey(ScheduledQueryName),
    description: optionalKey(ScheduledQueryDescription),
    queryLanguage: optionalKey(QueryLanguage),
    queryString: optionalKey(QueryString),
    logGroupIdentifiers: optionalKey(
      Schema_Array(LogGroupIdentifier).check(isMinLength(1), isMaxLength(50)),
    ),
    scheduleExpression: optionalKey(ScheduleExpression),
    timezone: optionalKey(ScheduleTimezone),
    startTimeOffset: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
    endTimeOffset: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
    destinationConfiguration: optionalKey(DestinationConfiguration),
    state: optionalKey(ScheduledQueryState),
    scheduleType: optionalKey(ScheduleType),
    lastTriggeredTime: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    lastExecutionStatus: optionalKey(ExecutionStatus),
    scheduleStartTime: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    scheduleEndTime: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    executionRoleArn: optionalKey(RoleArn),
    creationTime: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    lastUpdatedTime: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }),
);

export type GetScheduledQueryResponse = {
  readonly scheduledQueryArn?: typeof Schema_String.Type;
  readonly name?: ScheduledQueryName;
  readonly description?: ScheduledQueryDescription;
  readonly queryLanguage?: QueryLanguage;
  readonly queryString?: QueryString;
  readonly logGroupIdentifiers?: ReadonlyArray<LogGroupIdentifier>;
  readonly scheduleExpression?: ScheduleExpression;
  readonly timezone?: ScheduleTimezone;
  readonly startTimeOffset?: typeof Schema_Number.Type;
  readonly endTimeOffset?: typeof Schema_Number.Type;
  readonly destinationConfiguration?: DestinationConfiguration;
  readonly state?: ScheduledQueryState;
  readonly scheduleType?: ScheduleType;
  readonly lastTriggeredTime?: typeof Schema_Number.Type;
  readonly lastExecutionStatus?: ExecutionStatus;
  readonly scheduleStartTime?: typeof Schema_Number.Type;
  readonly scheduleEndTime?: typeof Schema_Number.Type;
  readonly executionRoleArn?: RoleArn;
  readonly creationTime?: typeof Schema_Number.Type;
  readonly lastUpdatedTime?: typeof Schema_Number.Type;
};

export const UpdateScheduledQueryRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      identifier: ScheduledQueryIdentifier,
      description: optionalKey(ScheduledQueryDescription),
      queryLanguage: QueryLanguage,
      queryString: QueryString,
      logGroupIdentifiers: optionalKey(
        Schema_Array(LogGroupIdentifier).check(isMinLength(1), isMaxLength(50)),
      ),
      scheduleExpression: ScheduleExpression,
      timezone: optionalKey(ScheduleTimezone),
      startTimeOffset: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(isInt()),
      ),
      endTimeOffset: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(isInt()),
      ),
      destinationConfiguration: optionalKey(DestinationConfiguration),
      scheduleStartTime: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      scheduleEndTime: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      executionRoleArn: RoleArn,
      state: optionalKey(ScheduledQueryState),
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
  readonly startTimeOffset?: typeof Schema_Number.Type;
  readonly endTimeOffset?: typeof Schema_Number.Type;
  readonly destinationConfiguration?: DestinationConfiguration;
  readonly scheduleStartTime?: typeof Schema_Number.Type;
  readonly scheduleEndTime?: typeof Schema_Number.Type;
  readonly executionRoleArn: RoleArn;
  readonly state?: ScheduledQueryState;
};

export const UpdateScheduledQueryResponse = GetScheduledQueryResponse;

export type UpdateScheduledQueryResponse = {
  readonly scheduledQueryArn?: typeof Schema_String.Type;
  readonly name?: ScheduledQueryName;
  readonly description?: ScheduledQueryDescription;
  readonly queryLanguage?: QueryLanguage;
  readonly queryString?: QueryString;
  readonly logGroupIdentifiers?: ReadonlyArray<LogGroupIdentifier>;
  readonly scheduleExpression?: ScheduleExpression;
  readonly timezone?: ScheduleTimezone;
  readonly startTimeOffset?: typeof Schema_Number.Type;
  readonly endTimeOffset?: typeof Schema_Number.Type;
  readonly destinationConfiguration?: DestinationConfiguration;
  readonly state?: ScheduledQueryState;
  readonly scheduleType?: ScheduleType;
  readonly lastTriggeredTime?: typeof Schema_Number.Type;
  readonly lastExecutionStatus?: ExecutionStatus;
  readonly scheduleStartTime?: typeof Schema_Number.Type;
  readonly scheduleEndTime?: typeof Schema_Number.Type;
  readonly executionRoleArn?: RoleArn;
  readonly creationTime?: typeof Schema_Number.Type;
  readonly lastUpdatedTime?: typeof Schema_Number.Type;
};

export const ScheduledQuerySummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    scheduledQueryArn: optionalKey(Schema_String),
    name: optionalKey(ScheduledQueryName),
    state: optionalKey(ScheduledQueryState),
    scheduleType: optionalKey(ScheduleType),
    lastTriggeredTime: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    lastExecutionStatus: optionalKey(ExecutionStatus),
    scheduleExpression: optionalKey(ScheduleExpression),
    timezone: optionalKey(ScheduleTimezone),
    destinationConfiguration: optionalKey(DestinationConfiguration),
    creationTime: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    lastUpdatedTime: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }).annotate({ identifier: "ScheduledQuerySummary" }),
);

export type ScheduledQuerySummary = {
  readonly scheduledQueryArn?: typeof Schema_String.Type;
  readonly name?: ScheduledQueryName;
  readonly state?: ScheduledQueryState;
  readonly scheduleType?: ScheduleType;
  readonly lastTriggeredTime?: typeof Schema_Number.Type;
  readonly lastExecutionStatus?: ExecutionStatus;
  readonly scheduleExpression?: ScheduleExpression;
  readonly timezone?: ScheduleTimezone;
  readonly destinationConfiguration?: DestinationConfiguration;
  readonly creationTime?: typeof Schema_Number.Type;
  readonly lastUpdatedTime?: typeof Schema_Number.Type;
};

export const DescribeMetricFiltersResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      metricFilters: optionalKey(Schema_Array(MetricFilter)),
      nextToken: optionalKey(NextToken),
    }),
);

export type DescribeMetricFiltersResponse = {
  readonly metricFilters?: ReadonlyArray<MetricFilter>;
  readonly nextToken?: NextToken;
};

export const GetTransformerResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    logGroupIdentifier: optionalKey(LogGroupIdentifier),
    creationTime: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    lastModifiedTime: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    transformerConfig: optionalKey(
      Schema_Array(Processor).check(isMinLength(1), isMaxLength(20)),
    ),
  }),
);

export type GetTransformerResponse = {
  readonly logGroupIdentifier?: LogGroupIdentifier;
  readonly creationTime?: typeof Schema_Number.Type;
  readonly lastModifiedTime?: typeof Schema_Number.Type;
  readonly transformerConfig?: ReadonlyArray<Processor>;
};

export const PutTransformerRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    logGroupIdentifier: LogGroupIdentifier,
    transformerConfig: Schema_Array(Processor).check(
      isMinLength(1),
      isMaxLength(20),
    ),
  }),
);

export type PutTransformerRequest = {
  readonly logGroupIdentifier: LogGroupIdentifier;
  readonly transformerConfig: ReadonlyArray<Processor>;
};

export const TestTransformerRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    transformerConfig: Schema_Array(Processor).check(
      isMinLength(1),
      isMaxLength(20),
    ),
    logEventMessages: Schema_Array(EventMessage).check(
      isMinLength(1),
      isMaxLength(50),
    ),
  }),
);

export type TestTransformerRequest = {
  readonly transformerConfig: ReadonlyArray<Processor>;
  readonly logEventMessages: ReadonlyArray<EventMessage>;
};

export const PutSubscriptionFilterRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      logGroupName: LogGroupName,
      filterName: FilterName,
      filterPattern: FilterPattern,
      destinationArn: optionalKey(DestinationArn),
      roleArn: optionalKey(RoleArn),
      distribution: optionalKey(Distribution),
      applyOnTransformedLogs: optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
      fieldSelectionCriteria: optionalKey(FieldSelectionCriteria),
      emitSystemFields: optionalKey(Schema_Array(Schema_String)),
      otlpDestination: optionalKey(OtlpDestinationConfiguration),
    }),
);

export type PutSubscriptionFilterRequest = {
  readonly logGroupName: LogGroupName;
  readonly filterName: FilterName;
  readonly filterPattern: FilterPattern;
  readonly destinationArn?: DestinationArn;
  readonly roleArn?: RoleArn;
  readonly distribution?: Distribution;
  readonly applyOnTransformedLogs?: typeof Schema_Boolean.Type;
  readonly fieldSelectionCriteria?: FieldSelectionCriteria;
  readonly emitSystemFields?: ReadonlyArray<typeof Schema_String.Type>;
  readonly otlpDestination?: OtlpDestinationConfiguration;
};

export const SubscriptionFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    filterName: optionalKey(FilterName),
    logGroupName: optionalKey(LogGroupName),
    filterPattern: optionalKey(FilterPattern),
    destinationArn: optionalKey(DestinationArn),
    roleArn: optionalKey(RoleArn),
    distribution: optionalKey(Distribution),
    applyOnTransformedLogs: optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    creationTime: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    fieldSelectionCriteria: optionalKey(FieldSelectionCriteria),
    emitSystemFields: optionalKey(Schema_Array(Schema_String)),
    otlpDestination: optionalKey(OtlpDestinationConfiguration),
  }).annotate({ identifier: "SubscriptionFilter" }),
);

export type SubscriptionFilter = {
  readonly filterName?: FilterName;
  readonly logGroupName?: LogGroupName;
  readonly filterPattern?: FilterPattern;
  readonly destinationArn?: DestinationArn;
  readonly roleArn?: RoleArn;
  readonly distribution?: Distribution;
  readonly applyOnTransformedLogs?: typeof Schema_Boolean.Type;
  readonly creationTime?: typeof Schema_Number.Type;
  readonly fieldSelectionCriteria?: FieldSelectionCriteria;
  readonly emitSystemFields?: ReadonlyArray<typeof Schema_String.Type>;
  readonly otlpDestination?: OtlpDestinationConfiguration;
};

export const IntegrationDetails = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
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
    Struct({
      nextToken: optionalKey(NextToken),
      scheduledQueries: optionalKey(Schema_Array(ScheduledQuerySummary)),
    }),
);

export type ListScheduledQueriesResponse = {
  readonly nextToken?: NextToken;
  readonly scheduledQueries?: ReadonlyArray<ScheduledQuerySummary>;
};

export const DescribeSubscriptionFiltersResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      subscriptionFilters: optionalKey(Schema_Array(SubscriptionFilter)),
      nextToken: optionalKey(NextToken),
    }),
  );

export type DescribeSubscriptionFiltersResponse = {
  readonly subscriptionFilters?: ReadonlyArray<SubscriptionFilter>;
  readonly nextToken?: NextToken;
};

export const GetIntegrationResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    integrationName: optionalKey(IntegrationName),
    integrationType: optionalKey(IntegrationType),
    integrationStatus: optionalKey(IntegrationStatus),
    integrationDetails: optionalKey(IntegrationDetails),
  }),
);

export type GetIntegrationResponse = {
  readonly integrationName?: IntegrationName;
  readonly integrationType?: IntegrationType;
  readonly integrationStatus?: IntegrationStatus;
  readonly integrationDetails?: IntegrationDetails;
};
