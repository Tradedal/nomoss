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
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  String as Schema_String,
  Struct as Schema_Struct,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-z][a-z0-9]*(-[a-z0-9]+)*$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^([a-z0-9-]{3,63}|arn:(aws(-[a-z]+)*):redshift-serverless:([a-z]{2}(-gov|(-iso[a-z]?))?|eusc-[a-z]+)-[a-z]+-\\d{1}:\\d{12}:workgroup\\/([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}|[a-z0-9-]{1,63}\\/[a-z0-9-]{1,63}))$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[a-z0-9]{8}(-[a-z0-9]{4}){3}-[a-z0-9]{12}(:\\d{0,2})?$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9a-zA-Z_]+$", "u")),
);

export const ActiveSessionsExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Message: Schema_optionalKey(Schema_String),
    }),
);

export type ActiveSessionsExceededException =
  typeof ActiveSessionsExceededException.Type;

export const ActiveStatementsExceededException =
  ActiveSessionsExceededException;

export type ActiveStatementsExceededException =
  typeof ActiveStatementsExceededException.Type;

export const ValidationException = ActiveSessionsExceededException;

export type ValidationException = typeof ValidationException.Type;

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_String,
    ResourceId: Schema_String,
  }),
);

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const BatchExecuteStatementException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Message: Schema_String,
      StatementId: Schema_String,
    }),
);

export type BatchExecuteStatementException =
  typeof BatchExecuteStatementException.Type;

export const InternalServerException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_String,
  }),
);

export type InternalServerException = typeof InternalServerException.Type;

export const CancelStatementResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Status: Schema_optionalKey(Schema_Boolean),
  }),
);

export type CancelStatementResponse = typeof CancelStatementResponse.Type;

export const QueryTimeoutException = ActiveSessionsExceededException;

export type QueryTimeoutException = typeof QueryTimeoutException.Type;

export const DatabaseConnectionException = InternalServerException;

export type DatabaseConnectionException =
  typeof DatabaseConnectionException.Type;

export const ActiveWaitingRequestsExceededException =
  ActiveSessionsExceededException;

export type ActiveWaitingRequestsExceededException =
  typeof ActiveWaitingRequestsExceededException.Type;

export const ExecuteStatementException = BatchExecuteStatementException;

export type ExecuteStatementException = typeof ExecuteStatementException.Type;

export const ListDatabasesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Databases: Schema_optionalKey(Schema_Array(Schema_String)),
    NextToken: Schema_optionalKey(Schema_String),
  }),
);

export type ListDatabasesResponse = typeof ListDatabasesResponse.Type;

export const ListSchemasResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Schemas: Schema_optionalKey(Schema_Array(Schema_String)),
    NextToken: Schema_optionalKey(Schema_String),
  }),
);

export type ListSchemasResponse = typeof ListSchemasResponse.Type;

export const ClusterIdentifierString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(63),
    schemaPattern.annotate({ identifier: "ClusterIdentifierString" }),
  ),
);

export type ClusterIdentifierString = typeof ClusterIdentifierString.Type;

export const StatementNameString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMaxCodePoints(2048).annotate({
      identifier: "StatementNameString",
    }),
  ),
);

export type StatementNameString = typeof StatementNameString.Type;

export const WorkgroupNameString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(3),
    Schema_isMaxCodePoints(128),
    schemaPattern_2.annotate({ identifier: "WorkgroupNameString" }),
  ),
);

export type WorkgroupNameString = typeof WorkgroupNameString.Type;

export const ClientToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64).annotate({ identifier: "ClientToken" }),
  ),
);

export type ClientToken = typeof ClientToken.Type;

export const ResultFormatString = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("JSON"), Schema_Literal("CSV")]).annotate({
    identifier: "ResultFormatString",
  }),
);

export type ResultFormatString = typeof ResultFormatString.Type;

export const UUID = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_3.annotate({ identifier: "UUID" })),
);

export type UUID = typeof UUID.Type;

export const ExecutionMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("TRANSACTION"),
    Schema_Literal("AUTO_COMMIT"),
  ]).annotate({ identifier: "ExecutionMode" }),
);

export type ExecutionMode = typeof ExecutionMode.Type;

export const StatementStatusString = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("SUBMITTED"),
    Schema_Literal("PICKED"),
    Schema_Literal("STARTED"),
    Schema_Literal("FINISHED"),
    Schema_Literal("ABORTED"),
    Schema_Literal("FAILED"),
  ]).annotate({ identifier: "StatementStatusString" }),
);

export type StatementStatusString = typeof StatementStatusString.Type;

export const StatusString = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("SUBMITTED"),
    Schema_Literal("PICKED"),
    Schema_Literal("STARTED"),
    Schema_Literal("FINISHED"),
    Schema_Literal("ABORTED"),
    Schema_Literal("FAILED"),
    Schema_Literal("ALL"),
  ]).annotate({ identifier: "StatusString" }),
);

export type StatusString = typeof StatusString.Type;

export const ColumnMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    isCaseSensitive: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    isCurrency: Schema_optionalKey(Schema_Boolean.annotate({ default: false })),
    isSigned: Schema_optionalKey(Schema_Boolean.annotate({ default: false })),
    label: Schema_optionalKey(Schema_String),
    name: Schema_optionalKey(Schema_String),
    nullable: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    precision: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    scale: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    schemaName: Schema_optionalKey(Schema_String),
    tableName: Schema_optionalKey(Schema_String),
    typeName: Schema_optionalKey(Schema_String),
    length: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    columnDefault: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "ColumnMetadata" }),
);

export type ColumnMetadata = typeof ColumnMetadata.Type;

export const Field = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        isNull: Schema_Boolean,
      }).annotate({ title: "isNull" }),
      Schema_Struct({
        booleanValue: Schema_Boolean,
      }).annotate({ title: "booleanValue" }),
      Schema_Struct({
        longValue: Schema_Number.annotate({ format: "int64" }).check(
          Schema_isInt(),
        ),
      }).annotate({ title: "longValue" }),
      Schema_Struct({
        doubleValue: Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
        ),
      }).annotate({ title: "doubleValue" }),
      Schema_Struct({
        stringValue: Schema_String,
      }).annotate({ title: "stringValue" }),
      Schema_Struct({
        blobValue: Schema_String,
      }).annotate({ title: "blobValue" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "Field" }),
);

export type Field = typeof Field.Type;

export const QueryRecords = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        CSVRecords: Schema_String,
      }).annotate({ title: "CSVRecords" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "QueryRecords" }),
);

export type QueryRecords = typeof QueryRecords.Type;

export const SessionStatusString = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("AVAILABLE"),
    Schema_Literal("BUSY"),
    Schema_Literal("CLOSED"),
  ]).annotate({ identifier: "SessionStatusString" }),
);

export type SessionStatusString = typeof SessionStatusString.Type;

export const TableMember = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(Schema_String),
    type: Schema_optionalKey(Schema_String),
    schema: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "TableMember" }),
);

export type TableMember = typeof TableMember.Type;

export const ParameterName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_4.annotate({ identifier: "ParameterName" }),
  ),
);

export type ParameterName = typeof ParameterName.Type;

export const ParameterValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1).annotate({ identifier: "ParameterValue" }),
  ),
);

export type ParameterValue = typeof ParameterValue.Type;

export const DescribeTableRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClusterIdentifier: Schema_optionalKey(ClusterIdentifierString),
    SecretArn: Schema_optionalKey(Schema_String),
    DbUser: Schema_optionalKey(Schema_String),
    Database: Schema_String,
    ConnectedDatabase: Schema_optionalKey(Schema_String),
    Schema: Schema_optionalKey(Schema_String),
    Table: Schema_optionalKey(Schema_String),
    NextToken: Schema_optionalKey(Schema_String),
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    WorkgroupName: Schema_optionalKey(WorkgroupNameString),
  }),
);

export type DescribeTableRequest = typeof DescribeTableRequest.Type;

export const ListDatabasesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClusterIdentifier: Schema_optionalKey(ClusterIdentifierString),
    Database: Schema_optionalKey(Schema_String),
    SecretArn: Schema_optionalKey(Schema_String),
    DbUser: Schema_optionalKey(Schema_String),
    NextToken: Schema_optionalKey(Schema_String),
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    WorkgroupName: Schema_optionalKey(WorkgroupNameString),
  }),
);

export type ListDatabasesRequest = typeof ListDatabasesRequest.Type;

export const ListSchemasRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClusterIdentifier: Schema_optionalKey(ClusterIdentifierString),
    SecretArn: Schema_optionalKey(Schema_String),
    DbUser: Schema_optionalKey(Schema_String),
    Database: Schema_String,
    ConnectedDatabase: Schema_optionalKey(Schema_String),
    SchemaPattern: Schema_optionalKey(Schema_String),
    NextToken: Schema_optionalKey(Schema_String),
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    WorkgroupName: Schema_optionalKey(WorkgroupNameString),
  }),
);

export type ListSchemasRequest = typeof ListSchemasRequest.Type;

export const ListTablesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClusterIdentifier: Schema_optionalKey(ClusterIdentifierString),
    SecretArn: Schema_optionalKey(Schema_String),
    DbUser: Schema_optionalKey(Schema_String),
    Database: Schema_String,
    ConnectedDatabase: Schema_optionalKey(Schema_String),
    SchemaPattern: Schema_optionalKey(Schema_String),
    TablePattern: Schema_optionalKey(Schema_String),
    NextToken: Schema_optionalKey(Schema_String),
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    WorkgroupName: Schema_optionalKey(WorkgroupNameString),
  }),
);

export type ListTablesRequest = typeof ListTablesRequest.Type;

export const CancelStatementRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: UUID,
  }),
);

export type CancelStatementRequest = typeof CancelStatementRequest.Type;

export const DescribeStatementRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: UUID,
    WaitTimeSeconds: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(30).annotate({
          expected: "a value less than or equal to 30",
        }),
      ),
    ),
  }),
);

export type DescribeStatementRequest = typeof DescribeStatementRequest.Type;

export const GetStatementResultRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: UUID,
    NextToken: Schema_optionalKey(Schema_String),
    WaitTimeSeconds: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(30).annotate({
          expected: "a value less than or equal to 30",
        }),
      ),
    ),
  }),
);

export type GetStatementResultRequest = typeof GetStatementResultRequest.Type;

export const GetStatementResultV2Request = GetStatementResultRequest;

export type GetStatementResultV2Request =
  typeof GetStatementResultV2Request.Type;

export const BatchExecuteStatementOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Id: Schema_optionalKey(UUID),
      CreatedAt: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      ClusterIdentifier: Schema_optionalKey(ClusterIdentifierString),
      DbUser: Schema_optionalKey(Schema_String),
      DbGroups: Schema_optionalKey(Schema_Array(Schema_String)),
      Database: Schema_optionalKey(Schema_String),
      SecretArn: Schema_optionalKey(Schema_String),
      WorkgroupName: Schema_optionalKey(WorkgroupNameString),
      SessionId: Schema_optionalKey(UUID),
      Status: Schema_optionalKey(StatementStatusString),
      RedshiftPid: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
      ),
      HasResultSet: Schema_optionalKey(Schema_Boolean),
    }),
);

export type BatchExecuteStatementOutput =
  typeof BatchExecuteStatementOutput.Type;

export const ExecuteStatementOutput = BatchExecuteStatementOutput;

export type ExecuteStatementOutput = typeof ExecuteStatementOutput.Type;

export const SubStatementData = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: UUID,
    Duration: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    Error: Schema_optionalKey(Schema_String),
    Status: Schema_optionalKey(StatementStatusString),
    CreatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    UpdatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    QueryString: Schema_optionalKey(Schema_String),
    ResultRows: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    ResultSize: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    RedshiftQueryId: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    RedshiftQueryUuid: Schema_optionalKey(Schema_String),
    HasResultSet: Schema_optionalKey(Schema_Boolean),
  }).annotate({ identifier: "SubStatementData" }),
);

export type SubStatementData = typeof SubStatementData.Type;

export const ListStatementsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(Schema_String),
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    StatementName: Schema_optionalKey(StatementNameString),
    Status: Schema_optionalKey(StatusString),
    RoleLevel: Schema_optionalKey(Schema_Boolean),
    Database: Schema_optionalKey(Schema_String),
    ClusterIdentifier: Schema_optionalKey(ClusterIdentifierString),
    WorkgroupName: Schema_optionalKey(WorkgroupNameString),
  }),
);

export type ListStatementsRequest = typeof ListStatementsRequest.Type;

export const DescribeTableResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TableName: Schema_optionalKey(Schema_String),
    ColumnList: Schema_optionalKey(Schema_Array(ColumnMetadata)),
    NextToken: Schema_optionalKey(Schema_String),
  }),
);

export type DescribeTableResponse = typeof DescribeTableResponse.Type;

export const GetStatementResultResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Records: Schema_Array(Schema_Array(Field)),
    ColumnMetadata: Schema_optionalKey(Schema_Array(ColumnMetadata)),
    TotalNumRows: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    NextToken: Schema_optionalKey(Schema_String),
  }),
);

export type GetStatementResultResponse = typeof GetStatementResultResponse.Type;

export const GetStatementResultV2Response = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Records: Schema_Array(QueryRecords),
      ColumnMetadata: Schema_optionalKey(Schema_Array(ColumnMetadata)),
      TotalNumRows: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64", default: 0 }).check(
          Schema_isInt(),
        ),
      ),
      ResultFormat: Schema_optionalKey(ResultFormatString),
      NextToken: Schema_optionalKey(Schema_String),
    }),
);

export type GetStatementResultV2Response =
  typeof GetStatementResultV2Response.Type;

export const ListSessionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(Schema_String),
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    SessionId: Schema_optionalKey(UUID),
    Status: Schema_optionalKey(SessionStatusString),
    RoleLevel: Schema_optionalKey(Schema_Boolean),
    ClusterIdentifier: Schema_optionalKey(ClusterIdentifierString),
    WorkgroupName: Schema_optionalKey(WorkgroupNameString),
    Database: Schema_optionalKey(Schema_String),
  }),
);

export type ListSessionsRequest = typeof ListSessionsRequest.Type;

export const SessionData = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SessionId: UUID,
    Status: SessionStatusString,
    CreatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    UpdatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Database: Schema_optionalKey(Schema_String),
    DbUser: Schema_optionalKey(Schema_String),
    ClusterIdentifier: Schema_optionalKey(Schema_String),
    WorkgroupName: Schema_optionalKey(WorkgroupNameString),
    SessionAliveSeconds: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(86400).annotate({
          expected: "a value less than or equal to 86400",
        }),
      ),
    ),
    SessionTtl: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CurrentStatementId: Schema_optionalKey(UUID),
  }).annotate({ identifier: "SessionData" }),
);

export type SessionData = typeof SessionData.Type;

export const ListTablesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Tables: Schema_optionalKey(Schema_Array(TableMember)),
    NextToken: Schema_optionalKey(Schema_String),
  }),
);

export type ListTablesResponse = typeof ListTablesResponse.Type;

export const SqlParameter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: ParameterName,
    value: ParameterValue,
  }).annotate({ identifier: "SqlParameter" }),
);

export type SqlParameter = typeof SqlParameter.Type;

export const ListSessionsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Sessions: Schema_Array(SessionData),
    NextToken: Schema_optionalKey(Schema_String),
  }),
);

export type ListSessionsResponse = typeof ListSessionsResponse.Type;

export const BatchExecuteStatementInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Sqls: Schema_Array(Schema_String).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(40),
    ),
    ClusterIdentifier: Schema_optionalKey(ClusterIdentifierString),
    SecretArn: Schema_optionalKey(Schema_String),
    DbUser: Schema_optionalKey(Schema_String),
    Database: Schema_optionalKey(Schema_String),
    WithEvent: Schema_optionalKey(Schema_Boolean),
    StatementName: Schema_optionalKey(StatementNameString),
    Parameters: Schema_optionalKey(
      Schema_Array(SqlParameter).check(Schema_isMinLength(1)),
    ),
    WorkgroupName: Schema_optionalKey(WorkgroupNameString),
    ClientToken: Schema_optionalKey(ClientToken),
    ResultFormat: Schema_optionalKey(ResultFormatString),
    SessionKeepAliveSeconds: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(86400).annotate({
          expected: "a value less than or equal to 86400",
        }),
      ),
    ),
    SessionId: Schema_optionalKey(UUID),
    ExecutionMode: Schema_optionalKey(ExecutionMode),
    WaitTimeSeconds: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(30).annotate({
          expected: "a value less than or equal to 30",
        }),
      ),
    ),
  }),
);

export type BatchExecuteStatementInput = typeof BatchExecuteStatementInput.Type;

export const DescribeStatementResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: UUID,
    SecretArn: Schema_optionalKey(Schema_String),
    DbUser: Schema_optionalKey(Schema_String),
    Database: Schema_optionalKey(Schema_String),
    ClusterIdentifier: Schema_optionalKey(Schema_String),
    Duration: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    Error: Schema_optionalKey(Schema_String),
    Status: Schema_optionalKey(StatusString),
    CreatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    UpdatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    RedshiftPid: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    HasResultSet: Schema_optionalKey(Schema_Boolean),
    QueryString: Schema_optionalKey(Schema_String),
    ResultRows: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    ResultSize: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    RedshiftQueryId: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    RedshiftQueryUuid: Schema_optionalKey(Schema_String),
    QueryParameters: Schema_optionalKey(
      Schema_Array(SqlParameter).check(Schema_isMinLength(1)),
    ),
    SubStatements: Schema_optionalKey(Schema_Array(SubStatementData)),
    WorkgroupName: Schema_optionalKey(WorkgroupNameString),
    ResultFormat: Schema_optionalKey(ResultFormatString),
    SessionId: Schema_optionalKey(Schema_String),
    ExecutionMode: Schema_optionalKey(ExecutionMode),
  }),
);

export type DescribeStatementResponse = typeof DescribeStatementResponse.Type;

export const ExecuteStatementInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Sql: Schema_String,
    ClusterIdentifier: Schema_optionalKey(ClusterIdentifierString),
    SecretArn: Schema_optionalKey(Schema_String),
    DbUser: Schema_optionalKey(Schema_String),
    Database: Schema_optionalKey(Schema_String),
    WithEvent: Schema_optionalKey(Schema_Boolean),
    StatementName: Schema_optionalKey(StatementNameString),
    Parameters: Schema_optionalKey(
      Schema_Array(SqlParameter).check(Schema_isMinLength(1)),
    ),
    WorkgroupName: Schema_optionalKey(WorkgroupNameString),
    ClientToken: Schema_optionalKey(ClientToken),
    ResultFormat: Schema_optionalKey(ResultFormatString),
    SessionKeepAliveSeconds: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(86400).annotate({
          expected: "a value less than or equal to 86400",
        }),
      ),
    ),
    SessionId: Schema_optionalKey(UUID),
    WaitTimeSeconds: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(30).annotate({
          expected: "a value less than or equal to 30",
        }),
      ),
    ),
  }),
);

export type ExecuteStatementInput = typeof ExecuteStatementInput.Type;

export const StatementData = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: UUID,
    QueryString: Schema_optionalKey(Schema_String),
    QueryStrings: Schema_optionalKey(Schema_Array(Schema_String)),
    SecretArn: Schema_optionalKey(Schema_String),
    Status: Schema_optionalKey(StatusString),
    StatementName: Schema_optionalKey(StatementNameString),
    CreatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    UpdatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    QueryParameters: Schema_optionalKey(
      Schema_Array(SqlParameter).check(Schema_isMinLength(1)),
    ),
    IsBatchStatement: Schema_optionalKey(Schema_Boolean),
    ResultFormat: Schema_optionalKey(ResultFormatString),
    SessionId: Schema_optionalKey(UUID),
  }).annotate({ identifier: "StatementData" }),
);

export type StatementData = typeof StatementData.Type;

export const ListStatementsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Statements: Schema_Array(StatementData),
    NextToken: Schema_optionalKey(Schema_String),
  }),
);

export type ListStatementsResponse = typeof ListStatementsResponse.Type;
