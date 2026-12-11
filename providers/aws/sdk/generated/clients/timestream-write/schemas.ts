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
  isPattern as Schema_isPattern,
  Literal as Schema_Literal,
  Never as Schema_Never,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_.-]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Z0-9]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[a-z0-9][\\.\\-a-z0-9]{1,61}[a-z0-9]$", "u"),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[a-zA-Z0-9|!\\-_*'\\(\\)]([a-zA-Z0-9]|[!\\-_*'\\(\\)\\/.])+$",
      "u",
    ),
  ),
);

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_String,
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const ServiceQuotaExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Message: Schema_optionalKey(Schema_String),
    }),
);

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const AccessDeniedException = ValidationException;

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ResourceNotFoundException = ServiceQuotaExceededException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ConflictException = ValidationException;

export type ConflictException = typeof ConflictException.Type;

export const InvalidEndpointException = ServiceQuotaExceededException;

export type InvalidEndpointException = typeof InvalidEndpointException.Type;

export const ThrottlingException = ValidationException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const InternalServerException = ValidationException;

export type InternalServerException = typeof InternalServerException.Type;

export const DeleteDatabaseRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DatabaseName: Schema_String,
  }),
);

export type DeleteDatabaseRequest = typeof DeleteDatabaseRequest.Type;

export const DeleteTableRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DatabaseName: Schema_String,
    TableName: Schema_String,
  }),
);

export type DeleteTableRequest = typeof DeleteTableRequest.Type;

export const DescribeDatabaseRequest = DeleteDatabaseRequest;

export type DescribeDatabaseRequest = typeof DescribeDatabaseRequest.Type;

export const DescribeEndpointsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Never),
);

export type DescribeEndpointsRequest = typeof DescribeEndpointsRequest.Type;

export const DescribeTableRequest = DeleteTableRequest;

export type DescribeTableRequest = typeof DescribeTableRequest.Type;

export const ListDatabasesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(Schema_String),
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(20).annotate({
          expected: "a value less than or equal to 20",
        }),
      ),
    ),
  }),
);

export type ListDatabasesRequest = typeof ListDatabasesRequest.Type;

export const ListTablesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DatabaseName: Schema_optionalKey(Schema_String),
    NextToken: Schema_optionalKey(Schema_String),
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(20).annotate({
          expected: "a value less than or equal to 20",
        }),
      ),
    ),
  }),
);

export type ListTablesRequest = typeof ListTablesRequest.Type;

export const ClientRequestToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64).annotate({ identifier: "ClientRequestToken" }),
  ),
);

export type ClientRequestToken = typeof ClientRequestToken.Type;

export const ResourceCreateAPIName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern.annotate({ identifier: "ResourceCreateAPIName" }),
  ),
);

export type ResourceCreateAPIName = typeof ResourceCreateAPIName.Type;

export const BatchLoadTaskId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(3),
    Schema_isMaxCodePoints(32),
    schemaPattern_2.annotate({ identifier: "BatchLoadTaskId" }),
  ),
);

export type BatchLoadTaskId = typeof BatchLoadTaskId.Type;

export const StringValue2048 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048).annotate({ identifier: "StringValue2048" }),
  ),
);

export type StringValue2048 = typeof StringValue2048.Type;

export const RetentionProperties = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MemoryStoreRetentionPeriodInHours: Schema_Number.annotate({
      format: "int64",
    }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(8766).annotate({
        expected: "a value less than or equal to 8766",
      }),
    ),
    MagneticStoreRetentionPeriodInDays: Schema_Number.annotate({
      format: "int64",
    }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(73000).annotate({
        expected: "a value less than or equal to 73000",
      }),
    ),
  }).annotate({ identifier: "RetentionProperties" }),
);

export type RetentionProperties = typeof RetentionProperties.Type;

export const Endpoint = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Address: Schema_String,
    CachePeriodInMinutes: Schema_Number.annotate({
      format: "int64",
      default: 0,
    }).check(Schema_isInt()),
  }).annotate({ identifier: "Endpoint" }),
);

export type Endpoint = typeof Endpoint.Type;

export const BatchLoadStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CREATED"),
    Schema_Literal("IN_PROGRESS"),
    Schema_Literal("FAILED"),
    Schema_Literal("SUCCEEDED"),
    Schema_Literal("PROGRESS_STOPPED"),
    Schema_Literal("PENDING_RESUME"),
  ]).annotate({ identifier: "BatchLoadStatus" }),
);

export type BatchLoadStatus = typeof BatchLoadStatus.Type;

export const AmazonResourceName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1011).annotate({ identifier: "AmazonResourceName" }),
  ),
);

export type AmazonResourceName = typeof AmazonResourceName.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128).annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const RecordsIngested = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Total: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    MemoryStore: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    MagneticStore: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
  }).annotate({ identifier: "RecordsIngested" }),
);

export type RecordsIngested = typeof RecordsIngested.Type;

export const RejectedRecord = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RecordIndex: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    Reason: Schema_optionalKey(Schema_String),
    ExistingVersion: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
  }).annotate({ identifier: "RejectedRecord" }),
);

export type RejectedRecord = typeof RejectedRecord.Type;

export const BatchLoadDataFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("CSV").annotate({ identifier: "BatchLoadDataFormat" }),
);

export type BatchLoadDataFormat = typeof BatchLoadDataFormat.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256).annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const TableStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ACTIVE"),
    Schema_Literal("DELETING"),
    Schema_Literal("RESTORING"),
  ]).annotate({ identifier: "TableStatus" }),
);

export type TableStatus = typeof TableStatus.Type;

export const BatchLoadProgressReport = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RecordsProcessed: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    RecordsIngested: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    ParseFailures: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    RecordIngestionFailures: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    FileFailures: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    BytesMetered: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
  }).annotate({ identifier: "BatchLoadProgressReport" }),
);

export type BatchLoadProgressReport = typeof BatchLoadProgressReport.Type;

export const SchemaName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1).annotate({ identifier: "SchemaName" }),
  ),
);

export type SchemaName = typeof SchemaName.Type;

export const MeasureValueType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("DOUBLE"),
    Schema_Literal("BIGINT"),
    Schema_Literal("VARCHAR"),
    Schema_Literal("BOOLEAN"),
    Schema_Literal("TIMESTAMP"),
    Schema_Literal("MULTI"),
  ]).annotate({ identifier: "MeasureValueType" }),
);

export type MeasureValueType = typeof MeasureValueType.Type;

export const StringValue256 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256).annotate({ identifier: "StringValue256" }),
  ),
);

export type StringValue256 = typeof StringValue256.Type;

export const TimeUnit = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("MILLISECONDS"),
    Schema_Literal("SECONDS"),
    Schema_Literal("MICROSECONDS"),
    Schema_Literal("NANOSECONDS"),
  ]).annotate({ identifier: "TimeUnit" }),
);

export type TimeUnit = typeof TimeUnit.Type;

export const S3BucketName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(3),
    Schema_isMaxCodePoints(63),
    schemaPattern_3.annotate({ identifier: "S3BucketName" }),
  ),
);

export type S3BucketName = typeof S3BucketName.Type;

export const S3ObjectKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1024),
    schemaPattern_4.annotate({ identifier: "S3ObjectKey" }),
  ),
);

export type S3ObjectKey = typeof S3ObjectKey.Type;

export const StringValue1 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1).annotate({ identifier: "StringValue1" }),
  ),
);

export type StringValue1 = typeof StringValue1.Type;

export const S3ObjectKeyPrefix = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(928),
    schemaPattern_4.annotate({ identifier: "S3ObjectKeyPrefix" }),
  ),
);

export type S3ObjectKeyPrefix = typeof S3ObjectKeyPrefix.Type;

export const S3EncryptionOption = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("SSE_S3"), Schema_Literal("SSE_KMS")]).annotate({
    identifier: "S3EncryptionOption",
  }),
);

export type S3EncryptionOption = typeof S3EncryptionOption.Type;

export const PartitionKeyType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("DIMENSION"),
    Schema_Literal("MEASURE"),
  ]).annotate({ identifier: "PartitionKeyType" }),
);

export type PartitionKeyType = typeof PartitionKeyType.Type;

export const PartitionKeyEnforcementLevel = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("REQUIRED"),
      Schema_Literal("OPTIONAL"),
    ]).annotate({ identifier: "PartitionKeyEnforcementLevel" }),
);

export type PartitionKeyEnforcementLevel =
  typeof PartitionKeyEnforcementLevel.Type;

export const DimensionValueType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("VARCHAR").annotate({ identifier: "DimensionValueType" }),
);

export type DimensionValueType = typeof DimensionValueType.Type;

export const ScalarMeasureValueType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("DOUBLE"),
    Schema_Literal("BIGINT"),
    Schema_Literal("BOOLEAN"),
    Schema_Literal("VARCHAR"),
    Schema_Literal("TIMESTAMP"),
  ]).annotate({ identifier: "ScalarMeasureValueType" }),
);

export type ScalarMeasureValueType = typeof ScalarMeasureValueType.Type;

export const CreateBatchLoadTaskResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      TaskId: BatchLoadTaskId,
    }),
);

export type CreateBatchLoadTaskResponse =
  typeof CreateBatchLoadTaskResponse.Type;

export const DescribeBatchLoadTaskRequest = CreateBatchLoadTaskResponse;

export type DescribeBatchLoadTaskRequest =
  typeof DescribeBatchLoadTaskRequest.Type;

export const ResumeBatchLoadTaskRequest = CreateBatchLoadTaskResponse;

export type ResumeBatchLoadTaskRequest = typeof ResumeBatchLoadTaskRequest.Type;

export const UpdateDatabaseRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DatabaseName: Schema_String,
    KmsKeyId: StringValue2048,
  }),
);

export type UpdateDatabaseRequest = typeof UpdateDatabaseRequest.Type;

export const Database = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_optionalKey(Schema_String),
    DatabaseName: Schema_optionalKey(Schema_String),
    TableCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    KmsKeyId: Schema_optionalKey(StringValue2048),
    CreationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastUpdatedTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "Database" }),
);

export type Database = typeof Database.Type;

export const DescribeEndpointsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Endpoints: Schema_Array(Endpoint),
  }),
);

export type DescribeEndpointsResponse = typeof DescribeEndpointsResponse.Type;

export const ListBatchLoadTasksRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(Schema_String),
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    TaskStatus: Schema_optionalKey(BatchLoadStatus),
  }),
);

export type ListBatchLoadTasksRequest = typeof ListBatchLoadTasksRequest.Type;

export const BatchLoadTask = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TaskId: Schema_optionalKey(BatchLoadTaskId),
    TaskStatus: Schema_optionalKey(BatchLoadStatus),
    DatabaseName: Schema_optionalKey(Schema_String),
    TableName: Schema_optionalKey(Schema_String),
    CreationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastUpdatedTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ResumableUntil: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "BatchLoadTask" }),
);

export type BatchLoadTask = typeof BatchLoadTask.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceARN: AmazonResourceName,
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceARN: AmazonResourceName,
    TagKeys: Schema_Array(TagKey).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(200),
    ),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const WriteRecordsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RecordsIngested: Schema_optionalKey(RecordsIngested),
  }),
);

export type WriteRecordsResponse = typeof WriteRecordsResponse.Type;

export const RejectedRecordsException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(Schema_String),
    RejectedRecords: Schema_optionalKey(Schema_Array(RejectedRecord)),
  }),
);

export type RejectedRecordsException = typeof RejectedRecordsException.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: TagKey,
    Value: TagValue,
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const DimensionMapping = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SourceColumn: Schema_optionalKey(SchemaName),
    DestinationColumn: Schema_optionalKey(SchemaName),
  }).annotate({ identifier: "DimensionMapping" }),
);

export type DimensionMapping = typeof DimensionMapping.Type;

export const MeasureValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: SchemaName,
    Value: StringValue2048,
    Type: MeasureValueType,
  }).annotate({ identifier: "MeasureValue" }),
);

export type MeasureValue = typeof MeasureValue.Type;

export const DataModelS3Configuration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BucketName: Schema_optionalKey(S3BucketName),
    ObjectKey: Schema_optionalKey(S3ObjectKey),
  }).annotate({ identifier: "DataModelS3Configuration" }),
);

export type DataModelS3Configuration = typeof DataModelS3Configuration.Type;

export const DataSourceS3Configuration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BucketName: S3BucketName,
    ObjectKeyPrefix: Schema_optionalKey(S3ObjectKey),
  }).annotate({ identifier: "DataSourceS3Configuration" }),
);

export type DataSourceS3Configuration = typeof DataSourceS3Configuration.Type;

export const CsvConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ColumnSeparator: Schema_optionalKey(StringValue1),
    EscapeChar: Schema_optionalKey(StringValue1),
    QuoteChar: Schema_optionalKey(StringValue1),
    NullValue: Schema_optionalKey(StringValue256),
    TrimWhiteSpace: Schema_optionalKey(Schema_Boolean),
  }).annotate({ identifier: "CsvConfiguration" }),
);

export type CsvConfiguration = typeof CsvConfiguration.Type;

export const ReportS3Configuration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BucketName: S3BucketName,
    ObjectKeyPrefix: Schema_optionalKey(S3ObjectKeyPrefix),
    EncryptionOption: Schema_optionalKey(S3EncryptionOption),
    KmsKeyId: Schema_optionalKey(StringValue2048),
  }).annotate({ identifier: "ReportS3Configuration" }),
);

export type ReportS3Configuration = typeof ReportS3Configuration.Type;

export const S3Configuration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BucketName: Schema_optionalKey(S3BucketName),
    ObjectKeyPrefix: Schema_optionalKey(S3ObjectKeyPrefix),
    EncryptionOption: Schema_optionalKey(S3EncryptionOption),
    KmsKeyId: Schema_optionalKey(StringValue2048),
  }).annotate({ identifier: "S3Configuration" }),
);

export type S3Configuration = typeof S3Configuration.Type;

export const PartitionKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Type: PartitionKeyType,
    Name: Schema_optionalKey(SchemaName),
    EnforcementInRecord: Schema_optionalKey(PartitionKeyEnforcementLevel),
  }).annotate({ identifier: "PartitionKey" }),
);

export type PartitionKey = typeof PartitionKey.Type;

export const Dimension = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: SchemaName,
    Value: Schema_String,
    DimensionValueType: Schema_optionalKey(DimensionValueType),
  }).annotate({ identifier: "Dimension" }),
);

export type Dimension = typeof Dimension.Type;

export const MultiMeasureAttributeMapping = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      SourceColumn: SchemaName,
      TargetMultiMeasureAttributeName: Schema_optionalKey(SchemaName),
      MeasureValueType: Schema_optionalKey(ScalarMeasureValueType),
    }).annotate({ identifier: "MultiMeasureAttributeMapping" }),
);

export type MultiMeasureAttributeMapping =
  typeof MultiMeasureAttributeMapping.Type;

export const CreateDatabaseResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Database: Schema_optionalKey(Database),
  }),
);

export type CreateDatabaseResponse = typeof CreateDatabaseResponse.Type;

export const DescribeDatabaseResponse = CreateDatabaseResponse;

export type DescribeDatabaseResponse = typeof DescribeDatabaseResponse.Type;

export const ListDatabasesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Databases: Schema_optionalKey(Schema_Array(Database)),
    NextToken: Schema_optionalKey(Schema_String),
  }),
);

export type ListDatabasesResponse = typeof ListDatabasesResponse.Type;

export const UpdateDatabaseResponse = CreateDatabaseResponse;

export type UpdateDatabaseResponse = typeof UpdateDatabaseResponse.Type;

export const ListBatchLoadTasksResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(Schema_String),
    BatchLoadTasks: Schema_optionalKey(Schema_Array(BatchLoadTask)),
  }),
);

export type ListBatchLoadTasksResponse = typeof ListBatchLoadTasksResponse.Type;

export const CreateDatabaseRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DatabaseName: ResourceCreateAPIName,
    KmsKeyId: Schema_optionalKey(StringValue2048),
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
    ),
  }),
);

export type CreateDatabaseRequest = typeof CreateDatabaseRequest.Type;

export const ListTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
      ),
    }),
);

export type ListTagsForResourceResponse =
  typeof ListTagsForResourceResponse.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceARN: AmazonResourceName,
    Tags: Schema_Array(Tag).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(200),
    ),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const DataSourceConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DataSourceS3Configuration: DataSourceS3Configuration,
    CsvConfiguration: Schema_optionalKey(CsvConfiguration),
    DataFormat: BatchLoadDataFormat,
  }).annotate({ identifier: "DataSourceConfiguration" }),
);

export type DataSourceConfiguration = typeof DataSourceConfiguration.Type;

export const ReportConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ReportS3Configuration: Schema_optionalKey(ReportS3Configuration),
  }).annotate({ identifier: "ReportConfiguration" }),
);

export type ReportConfiguration = typeof ReportConfiguration.Type;

export const MagneticStoreRejectedDataLocation =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      S3Configuration: Schema_optionalKey(S3Configuration),
    }).annotate({ identifier: "MagneticStoreRejectedDataLocation" }),
  );

export type MagneticStoreRejectedDataLocation =
  typeof MagneticStoreRejectedDataLocation.Type;

export const Schema1 = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CompositePartitionKey: Schema_optionalKey(
      Schema_Array(PartitionKey).check(Schema_isMinLength(1)),
    ),
  }).annotate({ identifier: "Schema" }),
);

export type Schema1 = typeof Schema1.Type;

export const Record1 = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Dimensions: Schema_optionalKey(
      Schema_Array(Dimension).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(128),
      ),
    ),
    MeasureName: Schema_optionalKey(SchemaName),
    MeasureValue: Schema_optionalKey(StringValue2048),
    MeasureValueType: Schema_optionalKey(MeasureValueType),
    Time: Schema_optionalKey(StringValue256),
    TimeUnit: Schema_optionalKey(TimeUnit),
    Version: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    MeasureValues: Schema_optionalKey(Schema_Array(MeasureValue)),
  }).annotate({ identifier: "Record" }),
);

export type Record1 = typeof Record1.Type;

export const MultiMeasureMappings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TargetMultiMeasureName: Schema_optionalKey(SchemaName),
    MultiMeasureAttributeMappings: Schema_Array(
      MultiMeasureAttributeMapping,
    ).check(Schema_isMinLength(1)),
  }).annotate({ identifier: "MultiMeasureMappings" }),
);

export type MultiMeasureMappings = typeof MultiMeasureMappings.Type;

export const MixedMeasureMapping = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MeasureName: Schema_optionalKey(SchemaName),
    SourceColumn: Schema_optionalKey(SchemaName),
    TargetMeasureName: Schema_optionalKey(SchemaName),
    MeasureValueType: MeasureValueType,
    MultiMeasureAttributeMappings: Schema_optionalKey(
      Schema_Array(MultiMeasureAttributeMapping).check(Schema_isMinLength(1)),
    ),
  }).annotate({ identifier: "MixedMeasureMapping" }),
);

export type MixedMeasureMapping = typeof MixedMeasureMapping.Type;

export const MagneticStoreWriteProperties = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      EnableMagneticStoreWrites: Schema_Boolean,
      MagneticStoreRejectedDataLocation: Schema_optionalKey(
        MagneticStoreRejectedDataLocation,
      ),
    }).annotate({ identifier: "MagneticStoreWriteProperties" }),
);

export type MagneticStoreWriteProperties =
  typeof MagneticStoreWriteProperties.Type;

export const WriteRecordsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DatabaseName: Schema_String,
    TableName: Schema_String,
    CommonAttributes: Schema_optionalKey(Record1),
    Records: Schema_Array(Record1).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(100),
    ),
  }),
);

export type WriteRecordsRequest = typeof WriteRecordsRequest.Type;

export const DataModel = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TimeColumn: Schema_optionalKey(StringValue256),
    TimeUnit: Schema_optionalKey(TimeUnit),
    DimensionMappings: Schema_Array(DimensionMapping).check(
      Schema_isMinLength(1),
    ),
    MultiMeasureMappings: Schema_optionalKey(MultiMeasureMappings),
    MixedMeasureMappings: Schema_optionalKey(
      Schema_Array(MixedMeasureMapping).check(Schema_isMinLength(1)),
    ),
    MeasureNameColumn: Schema_optionalKey(StringValue256),
  }).annotate({ identifier: "DataModel" }),
);

export type DataModel = typeof DataModel.Type;

export const CreateTableRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DatabaseName: ResourceCreateAPIName,
    TableName: ResourceCreateAPIName,
    RetentionProperties: Schema_optionalKey(RetentionProperties),
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
    ),
    MagneticStoreWriteProperties: Schema_optionalKey(
      MagneticStoreWriteProperties,
    ),
    Schema: Schema_optionalKey(Schema1),
  }),
);

export type CreateTableRequest = typeof CreateTableRequest.Type;

export const UpdateTableRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DatabaseName: Schema_String,
    TableName: Schema_String,
    RetentionProperties: Schema_optionalKey(RetentionProperties),
    MagneticStoreWriteProperties: Schema_optionalKey(
      MagneticStoreWriteProperties,
    ),
    Schema: Schema_optionalKey(Schema1),
  }),
);

export type UpdateTableRequest = typeof UpdateTableRequest.Type;

export const Table = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_optionalKey(Schema_String),
    TableName: Schema_optionalKey(Schema_String),
    DatabaseName: Schema_optionalKey(Schema_String),
    TableStatus: Schema_optionalKey(TableStatus),
    RetentionProperties: Schema_optionalKey(RetentionProperties),
    CreationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastUpdatedTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    MagneticStoreWriteProperties: Schema_optionalKey(
      MagneticStoreWriteProperties,
    ),
    Schema: Schema_optionalKey(Schema1),
  }).annotate({ identifier: "Table" }),
);

export type Table = typeof Table.Type;

export const DataModelConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DataModel: Schema_optionalKey(DataModel),
    DataModelS3Configuration: Schema_optionalKey(DataModelS3Configuration),
  }).annotate({ identifier: "DataModelConfiguration" }),
);

export type DataModelConfiguration = typeof DataModelConfiguration.Type;

export const CreateTableResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Table: Schema_optionalKey(Table),
  }),
);

export type CreateTableResponse = typeof CreateTableResponse.Type;

export const DescribeTableResponse = CreateTableResponse;

export type DescribeTableResponse = typeof DescribeTableResponse.Type;

export const ListTablesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Tables: Schema_optionalKey(Schema_Array(Table)),
    NextToken: Schema_optionalKey(Schema_String),
  }),
);

export type ListTablesResponse = typeof ListTablesResponse.Type;

export const UpdateTableResponse = CreateTableResponse;

export type UpdateTableResponse = typeof UpdateTableResponse.Type;

export const CreateBatchLoadTaskRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClientToken: Schema_optionalKey(ClientRequestToken),
    DataModelConfiguration: Schema_optionalKey(DataModelConfiguration),
    DataSourceConfiguration: DataSourceConfiguration,
    ReportConfiguration: ReportConfiguration,
    TargetDatabaseName: ResourceCreateAPIName,
    TargetTableName: ResourceCreateAPIName,
    RecordVersion: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
  }),
);

export type CreateBatchLoadTaskRequest = typeof CreateBatchLoadTaskRequest.Type;

export const BatchLoadTaskDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TaskId: Schema_optionalKey(BatchLoadTaskId),
    ErrorMessage: Schema_optionalKey(StringValue2048),
    DataSourceConfiguration: Schema_optionalKey(DataSourceConfiguration),
    ProgressReport: Schema_optionalKey(BatchLoadProgressReport),
    ReportConfiguration: Schema_optionalKey(ReportConfiguration),
    DataModelConfiguration: Schema_optionalKey(DataModelConfiguration),
    TargetDatabaseName: Schema_optionalKey(Schema_String),
    TargetTableName: Schema_optionalKey(Schema_String),
    TaskStatus: Schema_optionalKey(BatchLoadStatus),
    RecordVersion: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    CreationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastUpdatedTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ResumableUntil: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "BatchLoadTaskDescription" }),
);

export type BatchLoadTaskDescription = typeof BatchLoadTaskDescription.Type;

export const DescribeBatchLoadTaskResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      BatchLoadTaskDescription: BatchLoadTaskDescription,
    }),
);

export type DescribeBatchLoadTaskResponse =
  typeof DescribeBatchLoadTaskResponse.Type;
