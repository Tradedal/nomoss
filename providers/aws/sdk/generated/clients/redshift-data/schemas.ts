// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import {
  isGreaterThanOrEqualTo,
  isInt,
  isLessThanOrEqualTo,
  isMaxCodePoints,
  isMaxLength,
  isMinCodePoints,
  isMinLength,
  isPattern,
  Literal,
  optionalKey,
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  Number as Schema_Number,
  String as Schema_String,
  Struct,
  Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z][a-z0-9]*(-[a-z0-9]+)*$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^([a-z0-9-]{3,63}|arn:(aws(-[a-z]+)*):redshift-serverless:([a-z]{2}(-gov|(-iso[a-z]?))?|eusc-[a-z]+)-[a-z]+-\\d{1}:\\d{12}:workgroup\\/([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}|[a-z0-9-]{1,63}\\/[a-z0-9-]{1,63}))$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[a-z0-9]{8}(-[a-z0-9]{4}){3}-[a-z0-9]{12}(:\\d{0,2})?$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9a-zA-Z_]+$", "u")),
);

export const ActiveSessionsExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Message: optionalKey(Schema_String),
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
  Struct({
    Message: Schema_String,
    ResourceId: Schema_String,
  }),
);

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const BatchExecuteStatementException = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Message: Schema_String,
      StatementId: Schema_String,
    }),
);

export type BatchExecuteStatementException =
  typeof BatchExecuteStatementException.Type;

export const InternalServerException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: Schema_String,
  }),
);

export type InternalServerException = typeof InternalServerException.Type;

export const CancelStatementResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Status: optionalKey(Schema_Boolean),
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
  Struct({
    Databases: optionalKey(Schema_Array(Schema_String)),
    NextToken: optionalKey(Schema_String),
  }),
);

export type ListDatabasesResponse = typeof ListDatabasesResponse.Type;

export const ListSchemasResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Schemas: optionalKey(Schema_Array(Schema_String)),
    NextToken: optionalKey(Schema_String),
  }),
);

export type ListSchemasResponse = typeof ListSchemasResponse.Type;

export const ClusterIdentifierString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(63),
    schemaPattern.annotate({ identifier: "ClusterIdentifierString" }),
  ),
);

export type ClusterIdentifierString = typeof ClusterIdentifierString.Type;

export const StatementNameString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMaxCodePoints(2048).annotate({ identifier: "StatementNameString" }),
  ),
);

export type StatementNameString = typeof StatementNameString.Type;

export const WorkgroupNameString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(3),
    isMaxCodePoints(128),
    schemaPattern_2.annotate({ identifier: "WorkgroupNameString" }),
  ),
);

export type WorkgroupNameString = typeof WorkgroupNameString.Type;

export const ClientToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64).annotate({ identifier: "ClientToken" }),
  ),
);

export type ClientToken = typeof ClientToken.Type;

export const ResultFormatString = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("JSON"), Literal("CSV")]).annotate({
    identifier: "ResultFormatString",
  }),
);

export type ResultFormatString = typeof ResultFormatString.Type;

export const UUID = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_3.annotate({ identifier: "UUID" })),
);

export type UUID = typeof UUID.Type;

export const ExecutionMode = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("TRANSACTION"), Literal("AUTO_COMMIT")]).annotate({
    identifier: "ExecutionMode",
  }),
);

export type ExecutionMode = typeof ExecutionMode.Type;

export const StatementStatusString = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("SUBMITTED"),
    Literal("PICKED"),
    Literal("STARTED"),
    Literal("FINISHED"),
    Literal("ABORTED"),
    Literal("FAILED"),
  ]).annotate({ identifier: "StatementStatusString" }),
);

export type StatementStatusString = typeof StatementStatusString.Type;

export const StatusString = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("SUBMITTED"),
    Literal("PICKED"),
    Literal("STARTED"),
    Literal("FINISHED"),
    Literal("ABORTED"),
    Literal("FAILED"),
    Literal("ALL"),
  ]).annotate({ identifier: "StatusString" }),
);

export type StatusString = typeof StatusString.Type;

export const ColumnMetadata = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    isCaseSensitive: optionalKey(Schema_Boolean.annotate({ default: false })),
    isCurrency: optionalKey(Schema_Boolean.annotate({ default: false })),
    isSigned: optionalKey(Schema_Boolean.annotate({ default: false })),
    label: optionalKey(Schema_String),
    name: optionalKey(Schema_String),
    nullable: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    precision: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    scale: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    schemaName: optionalKey(Schema_String),
    tableName: optionalKey(Schema_String),
    typeName: optionalKey(Schema_String),
    length: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    columnDefault: optionalKey(Schema_String),
  }).annotate({ identifier: "ColumnMetadata" }),
);

export type ColumnMetadata = typeof ColumnMetadata.Type;

export const Field = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        isNull: Schema_Boolean,
      }).annotate({ title: "isNull" }),
      Struct({
        booleanValue: Schema_Boolean,
      }).annotate({ title: "booleanValue" }),
      Struct({
        longValue: Schema_Number.annotate({ format: "int64" }).check(isInt()),
      }).annotate({ title: "longValue" }),
      Struct({
        doubleValue: Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
        ),
      }).annotate({ title: "doubleValue" }),
      Struct({
        stringValue: Schema_String,
      }).annotate({ title: "stringValue" }),
      Struct({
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
  Union(
    [
      Struct({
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
  Union([Literal("AVAILABLE"), Literal("BUSY"), Literal("CLOSED")]).annotate({
    identifier: "SessionStatusString",
  }),
);

export type SessionStatusString = typeof SessionStatusString.Type;

export const TableMember = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(Schema_String),
    type: optionalKey(Schema_String),
    schema: optionalKey(Schema_String),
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
    isMinLength(1).annotate({ identifier: "ParameterValue" }),
  ),
);

export type ParameterValue = typeof ParameterValue.Type;

export const DescribeTableRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClusterIdentifier: optionalKey(ClusterIdentifierString),
    SecretArn: optionalKey(Schema_String),
    DbUser: optionalKey(Schema_String),
    Database: Schema_String,
    ConnectedDatabase: optionalKey(Schema_String),
    Schema: optionalKey(Schema_String),
    Table: optionalKey(Schema_String),
    NextToken: optionalKey(Schema_String),
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    WorkgroupName: optionalKey(WorkgroupNameString),
  }),
);

export type DescribeTableRequest = typeof DescribeTableRequest.Type;

export const ListDatabasesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClusterIdentifier: optionalKey(ClusterIdentifierString),
    Database: optionalKey(Schema_String),
    SecretArn: optionalKey(Schema_String),
    DbUser: optionalKey(Schema_String),
    NextToken: optionalKey(Schema_String),
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    WorkgroupName: optionalKey(WorkgroupNameString),
  }),
);

export type ListDatabasesRequest = typeof ListDatabasesRequest.Type;

export const ListSchemasRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClusterIdentifier: optionalKey(ClusterIdentifierString),
    SecretArn: optionalKey(Schema_String),
    DbUser: optionalKey(Schema_String),
    Database: Schema_String,
    ConnectedDatabase: optionalKey(Schema_String),
    SchemaPattern: optionalKey(Schema_String),
    NextToken: optionalKey(Schema_String),
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    WorkgroupName: optionalKey(WorkgroupNameString),
  }),
);

export type ListSchemasRequest = typeof ListSchemasRequest.Type;

export const ListTablesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClusterIdentifier: optionalKey(ClusterIdentifierString),
    SecretArn: optionalKey(Schema_String),
    DbUser: optionalKey(Schema_String),
    Database: Schema_String,
    ConnectedDatabase: optionalKey(Schema_String),
    SchemaPattern: optionalKey(Schema_String),
    TablePattern: optionalKey(Schema_String),
    NextToken: optionalKey(Schema_String),
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    WorkgroupName: optionalKey(WorkgroupNameString),
  }),
);

export type ListTablesRequest = typeof ListTablesRequest.Type;

export const CancelStatementRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: UUID,
  }),
);

export type CancelStatementRequest = typeof CancelStatementRequest.Type;

export const DescribeStatementRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: UUID,
    WaitTimeSeconds: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(30).annotate({
          expected: "a value less than or equal to 30",
        }),
      ),
    ),
  }),
);

export type DescribeStatementRequest = typeof DescribeStatementRequest.Type;

export const GetStatementResultRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: UUID,
    NextToken: optionalKey(Schema_String),
    WaitTimeSeconds: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(30).annotate({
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
    Struct({
      Id: optionalKey(UUID),
      CreatedAt: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      ClusterIdentifier: optionalKey(ClusterIdentifierString),
      DbUser: optionalKey(Schema_String),
      DbGroups: optionalKey(Schema_Array(Schema_String)),
      Database: optionalKey(Schema_String),
      SecretArn: optionalKey(Schema_String),
      WorkgroupName: optionalKey(WorkgroupNameString),
      SessionId: optionalKey(UUID),
      Status: optionalKey(StatementStatusString),
      RedshiftPid: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(isInt()),
      ),
      HasResultSet: optionalKey(Schema_Boolean),
    }),
);

export type BatchExecuteStatementOutput =
  typeof BatchExecuteStatementOutput.Type;

export const ExecuteStatementOutput = BatchExecuteStatementOutput;

export type ExecuteStatementOutput = typeof ExecuteStatementOutput.Type;

export const SubStatementData = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: UUID,
    Duration: optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(isInt()),
    ),
    Error: optionalKey(Schema_String),
    Status: optionalKey(StatementStatusString),
    CreatedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    UpdatedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    QueryString: optionalKey(Schema_String),
    ResultRows: optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(isInt()),
    ),
    ResultSize: optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(isInt()),
    ),
    RedshiftQueryId: optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(isInt()),
    ),
    RedshiftQueryUuid: optionalKey(Schema_String),
    HasResultSet: optionalKey(Schema_Boolean),
  }).annotate({ identifier: "SubStatementData" }),
);

export type SubStatementData = typeof SubStatementData.Type;

export const ListStatementsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NextToken: optionalKey(Schema_String),
    MaxResults: optionalKey(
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
    StatementName: optionalKey(StatementNameString),
    Status: optionalKey(StatusString),
    RoleLevel: optionalKey(Schema_Boolean),
    Database: optionalKey(Schema_String),
    ClusterIdentifier: optionalKey(ClusterIdentifierString),
    WorkgroupName: optionalKey(WorkgroupNameString),
  }),
);

export type ListStatementsRequest = typeof ListStatementsRequest.Type;

export const DescribeTableResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TableName: optionalKey(Schema_String),
    ColumnList: optionalKey(Schema_Array(ColumnMetadata)),
    NextToken: optionalKey(Schema_String),
  }),
);

export type DescribeTableResponse = typeof DescribeTableResponse.Type;

export const GetStatementResultResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Records: Schema_Array(Schema_Array(Field)),
    ColumnMetadata: optionalKey(Schema_Array(ColumnMetadata)),
    TotalNumRows: optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(isInt()),
    ),
    NextToken: optionalKey(Schema_String),
  }),
);

export type GetStatementResultResponse = typeof GetStatementResultResponse.Type;

export const GetStatementResultV2Response = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Records: Schema_Array(QueryRecords),
      ColumnMetadata: optionalKey(Schema_Array(ColumnMetadata)),
      TotalNumRows: optionalKey(
        Schema_Number.annotate({ format: "int64", default: 0 }).check(isInt()),
      ),
      ResultFormat: optionalKey(ResultFormatString),
      NextToken: optionalKey(Schema_String),
    }),
);

export type GetStatementResultV2Response =
  typeof GetStatementResultV2Response.Type;

export const ListSessionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NextToken: optionalKey(Schema_String),
    MaxResults: optionalKey(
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
    SessionId: optionalKey(UUID),
    Status: optionalKey(SessionStatusString),
    RoleLevel: optionalKey(Schema_Boolean),
    ClusterIdentifier: optionalKey(ClusterIdentifierString),
    WorkgroupName: optionalKey(WorkgroupNameString),
    Database: optionalKey(Schema_String),
  }),
);

export type ListSessionsRequest = typeof ListSessionsRequest.Type;

export const SessionData = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SessionId: UUID,
    Status: SessionStatusString,
    CreatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    UpdatedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Database: optionalKey(Schema_String),
    DbUser: optionalKey(Schema_String),
    ClusterIdentifier: optionalKey(Schema_String),
    WorkgroupName: optionalKey(WorkgroupNameString),
    SessionAliveSeconds: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(86400).annotate({
          expected: "a value less than or equal to 86400",
        }),
      ),
    ),
    SessionTtl: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CurrentStatementId: optionalKey(UUID),
  }).annotate({ identifier: "SessionData" }),
);

export type SessionData = typeof SessionData.Type;

export const ListTablesResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Tables: optionalKey(Schema_Array(TableMember)),
    NextToken: optionalKey(Schema_String),
  }),
);

export type ListTablesResponse = typeof ListTablesResponse.Type;

export const SqlParameter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: ParameterName,
    value: ParameterValue,
  }).annotate({ identifier: "SqlParameter" }),
);

export type SqlParameter = typeof SqlParameter.Type;

export const ListSessionsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Sessions: Schema_Array(SessionData),
    NextToken: optionalKey(Schema_String),
  }),
);

export type ListSessionsResponse = typeof ListSessionsResponse.Type;

export const BatchExecuteStatementInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Sqls: Schema_Array(Schema_String).check(isMinLength(1), isMaxLength(40)),
    ClusterIdentifier: optionalKey(ClusterIdentifierString),
    SecretArn: optionalKey(Schema_String),
    DbUser: optionalKey(Schema_String),
    Database: optionalKey(Schema_String),
    WithEvent: optionalKey(Schema_Boolean),
    StatementName: optionalKey(StatementNameString),
    Parameters: optionalKey(Schema_Array(SqlParameter).check(isMinLength(1))),
    WorkgroupName: optionalKey(WorkgroupNameString),
    ClientToken: optionalKey(ClientToken),
    ResultFormat: optionalKey(ResultFormatString),
    SessionKeepAliveSeconds: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(86400).annotate({
          expected: "a value less than or equal to 86400",
        }),
      ),
    ),
    SessionId: optionalKey(UUID),
    ExecutionMode: optionalKey(ExecutionMode),
    WaitTimeSeconds: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(30).annotate({
          expected: "a value less than or equal to 30",
        }),
      ),
    ),
  }),
);

export type BatchExecuteStatementInput = typeof BatchExecuteStatementInput.Type;

export const DescribeStatementResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: UUID,
    SecretArn: optionalKey(Schema_String),
    DbUser: optionalKey(Schema_String),
    Database: optionalKey(Schema_String),
    ClusterIdentifier: optionalKey(Schema_String),
    Duration: optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(isInt()),
    ),
    Error: optionalKey(Schema_String),
    Status: optionalKey(StatusString),
    CreatedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    UpdatedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    RedshiftPid: optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(isInt()),
    ),
    HasResultSet: optionalKey(Schema_Boolean),
    QueryString: optionalKey(Schema_String),
    ResultRows: optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(isInt()),
    ),
    ResultSize: optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(isInt()),
    ),
    RedshiftQueryId: optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(isInt()),
    ),
    RedshiftQueryUuid: optionalKey(Schema_String),
    QueryParameters: optionalKey(
      Schema_Array(SqlParameter).check(isMinLength(1)),
    ),
    SubStatements: optionalKey(Schema_Array(SubStatementData)),
    WorkgroupName: optionalKey(WorkgroupNameString),
    ResultFormat: optionalKey(ResultFormatString),
    SessionId: optionalKey(Schema_String),
    ExecutionMode: optionalKey(ExecutionMode),
  }),
);

export type DescribeStatementResponse = typeof DescribeStatementResponse.Type;

export const ExecuteStatementInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Sql: Schema_String,
    ClusterIdentifier: optionalKey(ClusterIdentifierString),
    SecretArn: optionalKey(Schema_String),
    DbUser: optionalKey(Schema_String),
    Database: optionalKey(Schema_String),
    WithEvent: optionalKey(Schema_Boolean),
    StatementName: optionalKey(StatementNameString),
    Parameters: optionalKey(Schema_Array(SqlParameter).check(isMinLength(1))),
    WorkgroupName: optionalKey(WorkgroupNameString),
    ClientToken: optionalKey(ClientToken),
    ResultFormat: optionalKey(ResultFormatString),
    SessionKeepAliveSeconds: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(86400).annotate({
          expected: "a value less than or equal to 86400",
        }),
      ),
    ),
    SessionId: optionalKey(UUID),
    WaitTimeSeconds: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(30).annotate({
          expected: "a value less than or equal to 30",
        }),
      ),
    ),
  }),
);

export type ExecuteStatementInput = typeof ExecuteStatementInput.Type;

export const StatementData = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: UUID,
    QueryString: optionalKey(Schema_String),
    QueryStrings: optionalKey(Schema_Array(Schema_String)),
    SecretArn: optionalKey(Schema_String),
    Status: optionalKey(StatusString),
    StatementName: optionalKey(StatementNameString),
    CreatedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    UpdatedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    QueryParameters: optionalKey(
      Schema_Array(SqlParameter).check(isMinLength(1)),
    ),
    IsBatchStatement: optionalKey(Schema_Boolean),
    ResultFormat: optionalKey(ResultFormatString),
    SessionId: optionalKey(UUID),
  }).annotate({ identifier: "StatementData" }),
);

export type StatementData = typeof StatementData.Type;

export const ListStatementsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Statements: Schema_Array(StatementData),
    NextToken: optionalKey(Schema_String),
  }),
);

export type ListStatementsResponse = typeof ListStatementsResponse.Type;
