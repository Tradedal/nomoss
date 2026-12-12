// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isInt as Schema_isInt,
  isLessThanOrEqualTo as Schema_isLessThanOrEqualTo,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMaxLength as Schema_isMaxLength,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  isPropertyNames as Schema_isPropertyNames,
  Literal as Schema_Literal,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[-a-z0-9]*:(bcm-data-exports):[-a-z0-9]*:[0-9]{12}:[-a-zA-Z0-9/:_]+$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\S\\s]*$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9A-Za-z\\-_]+$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")),
);

export const Arn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(20),
    Schema_isMaxCodePoints(2048),
    schemaPattern.annotate({ identifier: "Arn" }),
  ),
);

export type Arn = typeof Arn.Type;

export const GenericString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(1024),
    schemaPattern_2.annotate({ identifier: "GenericString" }),
  ),
);

export type GenericString = typeof GenericString.Type;

export const ValidationExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("unknownOperation"),
    Schema_Literal("cannotParse"),
    Schema_Literal("fieldValidationFailed"),
    Schema_Literal("other"),
  ]).annotate({ identifier: "ValidationExceptionReason" }),
);

export type ValidationExceptionReason = typeof ValidationExceptionReason.Type;

export const TableName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(1024),
    schemaPattern_2.annotate({ identifier: "TableName" }),
  ),
);

export type TableName = typeof TableName.Type;

export const NextPageToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(8192),
    schemaPattern_2.annotate({ identifier: "NextPageToken" }),
  ),
);

export type NextPageToken = typeof NextPageToken.Type;

export const ResourceTagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128).annotate({ identifier: "ResourceTagKey" }),
  ),
);

export type ResourceTagKey = typeof ResourceTagKey.Type;

export const ExportName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern_3.annotate({ identifier: "ExportName" }),
  ),
);

export type ExportName = typeof ExportName.Type;

export const ResourceTagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256).annotate({ identifier: "ResourceTagValue" }),
  ),
);

export type ResourceTagValue = typeof ResourceTagValue.Type;

export const ExecutionStatusCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("INITIATION_IN_PROCESS"),
    Schema_Literal("QUERY_QUEUED"),
    Schema_Literal("QUERY_IN_PROCESS"),
    Schema_Literal("QUERY_FAILURE"),
    Schema_Literal("DELIVERY_IN_PROCESS"),
    Schema_Literal("DELIVERY_SUCCESS"),
    Schema_Literal("DELIVERY_FAILURE"),
  ]).annotate({ identifier: "ExecutionStatusCode" }),
);

export type ExecutionStatusCode = typeof ExecutionStatusCode.Type;

export const ExecutionStatusReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("INSUFFICIENT_PERMISSION"),
    Schema_Literal("BILL_OWNER_CHANGED"),
    Schema_Literal("INTERNAL_FAILURE"),
    Schema_Literal("DEPRECATED"),
  ]).annotate({ identifier: "ExecutionStatusReason" }),
);

export type ExecutionStatusReason = typeof ExecutionStatusReason.Type;

export const ExportStatusCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("HEALTHY"),
    Schema_Literal("UNHEALTHY"),
  ]).annotate({ identifier: "ExportStatusCode" }),
);

export type ExportStatusCode = typeof ExportStatusCode.Type;

export const TablePropertyGenericString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(16384),
    schemaPattern_2.annotate({ identifier: "TablePropertyGenericString" }),
  ),
);

export type TablePropertyGenericString = typeof TablePropertyGenericString.Type;

export const QueryStatement = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(36000),
    schemaPattern_2.annotate({ identifier: "QueryStatement" }),
  ),
);

export type QueryStatement = typeof QueryStatement.Type;

export const FrequencyOption = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("SYNCHRONOUS").annotate({ identifier: "FrequencyOption" }),
);

export type FrequencyOption = typeof FrequencyOption.Type;

export const AccountId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(12),
    Schema_isMaxCodePoints(12),
    schemaPattern_4.annotate({ identifier: "AccountId" }),
  ),
);

export type AccountId = typeof AccountId.Type;

export const S3OutputType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CUSTOM"),
    Schema_Literal("ATHENA"),
    Schema_Literal("REDSHIFT"),
  ]).annotate({ identifier: "S3OutputType" }),
);

export type S3OutputType = typeof S3OutputType.Type;

export const FormatOption = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("TEXT_OR_CSV"),
    Schema_Literal("PARQUET"),
  ]).annotate({ identifier: "FormatOption" }),
);

export type FormatOption = typeof FormatOption.Type;

export const CompressionOption = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("GZIP"),
    Schema_Literal("PARQUET"),
    Schema_Literal("ZIP"),
  ]).annotate({ identifier: "CompressionOption" }),
);

export type CompressionOption = typeof CompressionOption.Type;

export const OverwriteOption = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CREATE_NEW_REPORT"),
    Schema_Literal("OVERWRITE_REPORT"),
  ]).annotate({ identifier: "OverwriteOption" }),
);

export type OverwriteOption = typeof OverwriteOption.Type;

export const CreateExportResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ExportArn: Schema_optionalKey(Arn),
  }),
);

export type CreateExportResponse = typeof CreateExportResponse.Type;

export const DeleteExportRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ExportArn: Arn,
  }),
);

export type DeleteExportRequest = typeof DeleteExportRequest.Type;

export const DeleteExportResponse = CreateExportResponse;

export type DeleteExportResponse = typeof DeleteExportResponse.Type;

export const GetExportRequest = DeleteExportRequest;

export type GetExportRequest = typeof GetExportRequest.Type;

export const UpdateExportResponse = CreateExportResponse;

export type UpdateExportResponse = typeof UpdateExportResponse.Type;

export const ServiceQuotaExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Message: GenericString,
      ResourceId: Schema_optionalKey(GenericString),
      ResourceType: Schema_optionalKey(GenericString),
      QuotaCode: GenericString,
      ServiceCode: GenericString,
    }),
);

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: GenericString,
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ThrottlingException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: GenericString,
    QuotaCode: Schema_optionalKey(GenericString),
    ServiceCode: Schema_optionalKey(GenericString),
  }),
);

export type ThrottlingException = typeof ThrottlingException.Type;

export const InternalServerException = AccessDeniedException;

export type InternalServerException = typeof InternalServerException.Type;

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: GenericString,
    ResourceId: GenericString,
    ResourceType: GenericString,
  }),
);

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const GetExecutionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ExportArn: Arn,
    ExecutionId: GenericString,
  }),
);

export type GetExecutionRequest = typeof GetExecutionRequest.Type;

export const ValidationExceptionField = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: GenericString,
    Message: GenericString,
  }).annotate({ identifier: "ValidationExceptionField" }),
);

export type ValidationExceptionField = typeof ValidationExceptionField.Type;

export const Column = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(GenericString),
    Type: Schema_optionalKey(GenericString),
    Description: Schema_optionalKey(GenericString),
  }).annotate({ identifier: "Column" }),
);

export type Column = typeof Column.Type;

export const TablePropertyDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(GenericString),
    ValidValues: Schema_optionalKey(Schema_Array(GenericString)),
    DefaultValue: Schema_optionalKey(GenericString),
    Description: Schema_optionalKey(GenericString),
  }).annotate({ identifier: "TablePropertyDescription" }),
);

export type TablePropertyDescription = typeof TablePropertyDescription.Type;

export const ListExecutionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ExportArn: Arn,
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(300).annotate({
          expected: "a value less than or equal to 300",
        }),
      ),
    ),
    NextToken: Schema_optionalKey(NextPageToken),
  }),
);

export type ListExecutionsRequest = typeof ListExecutionsRequest.Type;

export const ListExportsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(300).annotate({
          expected: "a value less than or equal to 300",
        }),
      ),
    ),
    NextToken: Schema_optionalKey(NextPageToken),
  }),
);

export type ListExportsRequest = typeof ListExportsRequest.Type;

export const ListTablesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(NextPageToken),
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(300).annotate({
          expected: "a value less than or equal to 300",
        }),
      ),
    ),
  }),
);

export type ListTablesRequest = typeof ListTablesRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Arn,
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(300).annotate({
          expected: "a value less than or equal to 300",
        }),
      ),
    ),
    NextToken: Schema_optionalKey(NextPageToken),
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Arn,
    ResourceTagKeys: Schema_Array(ResourceTagKey).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(200),
    ),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const ResourceTag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: ResourceTagKey,
    Value: ResourceTagValue,
  }).annotate({ identifier: "ResourceTag" }),
);

export type ResourceTag = typeof ResourceTag.Type;

export const ExecutionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StatusCode: Schema_optionalKey(ExecutionStatusCode),
    StatusReason: Schema_optionalKey(ExecutionStatusReason),
    CreatedAt: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    CompletedAt: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    LastUpdatedAt: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
  }).annotate({ identifier: "ExecutionStatus" }),
);

export type ExecutionStatus = typeof ExecutionStatus.Type;

export const ExportStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StatusCode: Schema_optionalKey(ExportStatusCode),
    StatusReason: Schema_optionalKey(ExecutionStatusReason),
    CreatedAt: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    LastUpdatedAt: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    LastRefreshedAt: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
  }).annotate({ identifier: "ExportStatus" }),
);

export type ExportStatus = typeof ExportStatus.Type;

export const TableProperties = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, TablePropertyGenericString).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(1024),
        schemaPattern_2,
      ),
    ).annotate({
      identifier: "TableProperties",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TableProperties = typeof TableProperties.Type;

export const RefreshCadence = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Frequency: FrequencyOption,
  }).annotate({ identifier: "RefreshCadence" }),
);

export type RefreshCadence = typeof RefreshCadence.Type;

export const S3OutputConfigurations = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OutputType: S3OutputType,
    Format: FormatOption,
    Compression: CompressionOption,
    Overwrite: OverwriteOption,
  }).annotate({ identifier: "S3OutputConfigurations" }),
);

export type S3OutputConfigurations = typeof S3OutputConfigurations.Type;

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: GenericString,
    Reason: Schema_optionalKey(ValidationExceptionReason),
    Fields: Schema_optionalKey(Schema_Array(ValidationExceptionField)),
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const Table = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TableName: Schema_optionalKey(TableName),
    Description: Schema_optionalKey(GenericString),
    TableProperties: Schema_optionalKey(Schema_Array(TablePropertyDescription)),
  }).annotate({ identifier: "Table" }),
);

export type Table = typeof Table.Type;

export const ListTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ResourceTags: Schema_optionalKey(
        Schema_Array(ResourceTag).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(200),
        ),
      ),
      NextToken: Schema_optionalKey(NextPageToken),
    }),
);

export type ListTagsForResourceResponse =
  typeof ListTagsForResourceResponse.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Arn,
    ResourceTags: Schema_Array(ResourceTag).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(200),
    ),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const ExecutionReference = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ExecutionId: GenericString,
    ExecutionStatus: ExecutionStatus,
  }).annotate({ identifier: "ExecutionReference" }),
);

export type ExecutionReference = typeof ExecutionReference.Type;

export const ExportReference = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ExportArn: Arn,
    ExportName: ExportName,
    ExportStatus: ExportStatus,
  }).annotate({ identifier: "ExportReference" }),
);

export type ExportReference = typeof ExportReference.Type;

export const GetTableRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TableName: TableName,
    TableProperties: Schema_optionalKey(TableProperties),
  }),
);

export type GetTableRequest = typeof GetTableRequest.Type;

export const GetTableResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TableName: Schema_optionalKey(TableName),
    Description: Schema_optionalKey(GenericString),
    TableProperties: Schema_optionalKey(TableProperties),
    Schema: Schema_optionalKey(Schema_Array(Column)),
  }),
);

export type GetTableResponse = typeof GetTableResponse.Type;

export const TableConfigurations = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, TableProperties).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(1024),
        schemaPattern_2,
      ),
    ).annotate({
      identifier: "TableConfigurations",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TableConfigurations = typeof TableConfigurations.Type;

export const S3Destination = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    S3Bucket: GenericString,
    S3BucketOwner: Schema_optionalKey(AccountId),
    S3Prefix: GenericString,
    S3Region: GenericString,
    S3OutputConfigurations: S3OutputConfigurations,
  }).annotate({ identifier: "S3Destination" }),
);

export type S3Destination = typeof S3Destination.Type;

export const ListTablesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Tables: Schema_optionalKey(Schema_Array(Table)),
    NextToken: Schema_optionalKey(NextPageToken),
  }),
);

export type ListTablesResponse = typeof ListTablesResponse.Type;

export const ListExecutionsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Executions: Schema_optionalKey(Schema_Array(ExecutionReference)),
    NextToken: Schema_optionalKey(NextPageToken),
  }),
);

export type ListExecutionsResponse = typeof ListExecutionsResponse.Type;

export const ListExportsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Exports: Schema_optionalKey(Schema_Array(ExportReference)),
    NextToken: Schema_optionalKey(NextPageToken),
  }),
);

export type ListExportsResponse = typeof ListExportsResponse.Type;

export const DataQuery = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    QueryStatement: QueryStatement,
    TableConfigurations: Schema_optionalKey(TableConfigurations),
  }).annotate({ identifier: "DataQuery" }),
);

export type DataQuery = typeof DataQuery.Type;

export const DestinationConfigurations = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    S3Destination: S3Destination,
  }).annotate({ identifier: "DestinationConfigurations" }),
);

export type DestinationConfigurations = typeof DestinationConfigurations.Type;

export const Export = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ExportArn: Schema_optionalKey(Arn),
    Name: ExportName,
    Description: Schema_optionalKey(GenericString),
    DataQuery: DataQuery,
    DestinationConfigurations: DestinationConfigurations,
    RefreshCadence: RefreshCadence,
  }).annotate({ identifier: "Export" }),
);

export type Export = typeof Export.Type;

export const CreateExportRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Export: Export,
    ResourceTags: Schema_optionalKey(
      Schema_Array(ResourceTag).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(200),
      ),
    ),
  }),
);

export type CreateExportRequest = typeof CreateExportRequest.Type;

export const GetExecutionResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ExecutionId: Schema_optionalKey(GenericString),
    Export: Schema_optionalKey(Export),
    ExecutionStatus: Schema_optionalKey(ExecutionStatus),
  }),
);

export type GetExecutionResponse = typeof GetExecutionResponse.Type;

export const GetExportResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Export: Schema_optionalKey(Export),
    ExportStatus: Schema_optionalKey(ExportStatus),
  }),
);

export type GetExportResponse = typeof GetExportResponse.Type;

export const UpdateExportRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ExportArn: Arn,
    Export: Export,
  }),
);

export type UpdateExportRequest = typeof UpdateExportRequest.Type;
