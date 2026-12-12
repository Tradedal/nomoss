// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  type Codec as Schema_Codec,
  isFinite as Schema_isFinite,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMinCodePoints as Schema_isMinCodePoints,
  Json as Schema_Json,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
  suspend as Schema_suspend,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type AccessDeniedException = {
  readonly message?: typeof Schema_String.Type;
};

export const BadRequestException = AccessDeniedException;

export type BadRequestException = {
  readonly message?: typeof Schema_String.Type;
};

export const DatabaseErrorException = AccessDeniedException;

export type DatabaseErrorException = {
  readonly message?: typeof Schema_String.Type;
};

export const DatabaseNotFoundException = AccessDeniedException;

export type DatabaseNotFoundException = {
  readonly message?: typeof Schema_String.Type;
};

export const DatabaseResumingException = AccessDeniedException;

export type DatabaseResumingException = {
  readonly message?: typeof Schema_String.Type;
};

export const DatabaseUnavailableException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(
      Schema_String,
      Schema_Json.annotate({ expected: "JSON value" }),
    ),
);

export type DatabaseUnavailableException = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_Json.Type>
>;

export const ForbiddenException = AccessDeniedException;

export type ForbiddenException = {
  readonly message?: typeof Schema_String.Type;
};

export const HttpEndpointNotEnabledException = AccessDeniedException;

export type HttpEndpointNotEnabledException = {
  readonly message?: typeof Schema_String.Type;
};

export const InternalServerErrorException = DatabaseUnavailableException;

export type InternalServerErrorException = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_Json.Type>
>;

export const InvalidResourceStateException = AccessDeniedException;

export type InvalidResourceStateException = {
  readonly message?: typeof Schema_String.Type;
};

export const InvalidSecretException = AccessDeniedException;

export type InvalidSecretException = {
  readonly message?: typeof Schema_String.Type;
};

export const SecretsErrorException = AccessDeniedException;

export type SecretsErrorException = {
  readonly message?: typeof Schema_String.Type;
};

export const ServiceUnavailableError = DatabaseUnavailableException;

export type ServiceUnavailableError = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_Json.Type>
>;

export const StatementTimeoutException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    dbConnectionId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }),
);

export type StatementTimeoutException = {
  readonly message?: typeof Schema_String.Type;
  readonly dbConnectionId?: typeof Schema_Number.Type;
};

export const TransactionNotFoundException = AccessDeniedException;

export type TransactionNotFoundException = {
  readonly message?: typeof Schema_String.Type;
};

export const BeginTransactionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinCodePoints(11),
      Schema_isMaxCodePoints(570),
    ),
    secretArn: Schema_String.check(
      Schema_isMinCodePoints(11),
      Schema_isMaxCodePoints(570),
    ),
    database: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(64))),
    ),
    schema: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(64))),
    ),
  }),
);

export type BeginTransactionRequest = {
  readonly resourceArn: typeof Schema_String.Type;
  readonly secretArn: typeof Schema_String.Type;
  readonly database?: typeof Schema_String.Type;
  readonly schema?: typeof Schema_String.Type;
};

export const BeginTransactionResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      transactionId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(192)),
        ),
      ),
    }),
);

export type BeginTransactionResponseContent = {
  readonly transactionId?: typeof Schema_String.Type;
};

export const CommitTransactionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinCodePoints(11),
      Schema_isMaxCodePoints(570),
    ),
    secretArn: Schema_String.check(
      Schema_isMinCodePoints(11),
      Schema_isMaxCodePoints(570),
    ),
    transactionId: Schema_String.check(Schema_isMaxCodePoints(192)),
  }),
);

export type CommitTransactionRequest = {
  readonly resourceArn: typeof Schema_String.Type;
  readonly secretArn: typeof Schema_String.Type;
  readonly transactionId: typeof Schema_String.Type;
};

export const CommitTransactionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      transactionStatus: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(128)),
        ),
      ),
    }),
  );

export type CommitTransactionResponseContent = {
  readonly transactionStatus?: typeof Schema_String.Type;
};

export const NotFoundException = AccessDeniedException;

export type NotFoundException = {
  readonly message?: typeof Schema_String.Type;
};

export const ExecuteSqlRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    dbClusterOrInstanceArn: Schema_String.check(
      Schema_isMinCodePoints(11),
      Schema_isMaxCodePoints(570),
    ),
    awsSecretStoreArn: Schema_String.check(
      Schema_isMinCodePoints(11),
      Schema_isMaxCodePoints(570),
    ),
    sqlStatements: Schema_String.check(Schema_isMaxCodePoints(65536)),
    database: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(64))),
    ),
    schema: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(64))),
    ),
  }),
);

export type ExecuteSqlRequest = {
  readonly dbClusterOrInstanceArn: typeof Schema_String.Type;
  readonly awsSecretStoreArn: typeof Schema_String.Type;
  readonly sqlStatements: typeof Schema_String.Type;
  readonly database?: typeof Schema_String.Type;
  readonly schema?: typeof Schema_String.Type;
};

export const UnsupportedResultException = AccessDeniedException;

export type UnsupportedResultException = {
  readonly message?: typeof Schema_String.Type;
};

export const RollbackTransactionRequest = CommitTransactionRequest;

export type RollbackTransactionRequest = {
  readonly resourceArn: typeof Schema_String.Type;
  readonly secretArn: typeof Schema_String.Type;
  readonly transactionId: typeof Schema_String.Type;
};

export const RollbackTransactionResponseContent =
  CommitTransactionResponseContent;

export type RollbackTransactionResponseContent = {
  readonly transactionStatus?: typeof Schema_String.Type;
};

export const RecordsFormatType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RecordsFormatType" }),
);

export type RecordsFormatType = typeof Schema_String.Type;

export const ColumnMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    type: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    typeName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    label: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    schemaName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    tableName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    isAutoIncrement: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    isSigned: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    isCurrency: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    isCaseSensitive: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    nullable: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    precision: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    scale: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    arrayBaseColumnType: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "ColumnMetadata" }),
);

export type ColumnMetadata = {
  readonly name?: typeof Schema_String.Type;
  readonly type?: typeof Schema_Number.Type;
  readonly typeName?: typeof Schema_String.Type;
  readonly label?: typeof Schema_String.Type;
  readonly schemaName?: typeof Schema_String.Type;
  readonly tableName?: typeof Schema_String.Type;
  readonly isAutoIncrement?: typeof Schema_Boolean.Type;
  readonly isSigned?: typeof Schema_Boolean.Type;
  readonly isCurrency?: typeof Schema_Boolean.Type;
  readonly isCaseSensitive?: typeof Schema_Boolean.Type;
  readonly nullable?: typeof Schema_Number.Type;
  readonly precision?: typeof Schema_Number.Type;
  readonly scale?: typeof Schema_Number.Type;
  readonly arrayBaseColumnType?: typeof Schema_Number.Type;
};

export const TypeHint = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TypeHint" }),
);

export type TypeHint = typeof Schema_String.Type;

export const DecimalReturnType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DecimalReturnType" }),
);

export type DecimalReturnType = typeof Schema_String.Type;

export const LongReturnType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LongReturnType" }),
);

export type LongReturnType = typeof Schema_String.Type;

export const ArrayValue: Schema_Codec<ArrayValue> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union(
      [
        Schema_Struct({
          booleanValues: Schema_Array(Schema_Boolean),
        }).annotate({ title: "booleanValues" }),
        Schema_Struct({
          longValues: Schema_Array(Schema_Number.check(Schema_isFinite())),
        }).annotate({ title: "longValues" }),
        Schema_Struct({
          doubleValues: Schema_Array(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        }).annotate({ title: "doubleValues" }),
        Schema_Struct({
          stringValues: Schema_Array(Schema_String),
        }).annotate({ title: "stringValues" }),
        Schema_Struct({
          arrayValues: Schema_Array(
            Schema_suspend((): Schema_Codec<ArrayValue> => ArrayValue),
          ),
        }).annotate({ title: "arrayValues" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "ArrayValue" }),
  );

export type ArrayValue =
  | {
      readonly booleanValues: ReadonlyArray<typeof Schema_Boolean.Type>;
    }
  | {
      readonly longValues: ReadonlyArray<typeof Schema_Number.Type>;
    }
  | {
      readonly doubleValues: ReadonlyArray<typeof Schema_Number.Type>;
    }
  | {
      readonly stringValues: ReadonlyArray<typeof Schema_String.Type>;
    }
  | {
      readonly arrayValues: ReadonlyArray<ArrayValue>;
    };

export const StructValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    attributes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_suspend((): Schema_Codec<Value> => Value)),
      ),
    ),
  }).annotate({ identifier: "StructValue" }),
);

export type StructValue = {
  readonly attributes?: ReadonlyArray<Value>;
};

export const ResultSetMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    columnCount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    columnMetadata: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ColumnMetadata)),
    ),
  }).annotate({ identifier: "ResultSetMetadata" }),
);

export type ResultSetMetadata = {
  readonly columnCount?: typeof Schema_Number.Type;
  readonly columnMetadata?: ReadonlyArray<ColumnMetadata>;
};

export const ResultSetOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    decimalReturnType: Schema_optionalKey(
      optionalRestJsonMember(DecimalReturnType),
    ),
    longReturnType: Schema_optionalKey(optionalRestJsonMember(LongReturnType)),
  }).annotate({ identifier: "ResultSetOptions" }),
);

export type ResultSetOptions = {
  readonly decimalReturnType?: DecimalReturnType;
  readonly longReturnType?: LongReturnType;
};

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
        longValue: Schema_Number.check(Schema_isFinite()),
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
      Schema_Struct({
        arrayValue: ArrayValue,
      }).annotate({ title: "arrayValue" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "Field" }),
);

export type Field =
  | {
      readonly isNull: typeof Schema_Boolean.Type;
    }
  | {
      readonly booleanValue: typeof Schema_Boolean.Type;
    }
  | {
      readonly longValue: typeof Schema_Number.Type;
    }
  | {
      readonly doubleValue: typeof Schema_Number.Type;
    }
  | {
      readonly stringValue: typeof Schema_String.Type;
    }
  | {
      readonly blobValue: typeof Schema_String.Type;
    }
  | {
      readonly arrayValue: ArrayValue;
    };

export const Value: Schema_Codec<Value> = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        isNull: Schema_Boolean,
      }).annotate({ title: "isNull" }),
      Schema_Struct({
        bitValue: Schema_Boolean,
      }).annotate({ title: "bitValue" }),
      Schema_Struct({
        bigIntValue: Schema_Number.check(Schema_isFinite()),
      }).annotate({ title: "bigIntValue" }),
      Schema_Struct({
        intValue: Schema_Number.check(Schema_isFinite()),
      }).annotate({ title: "intValue" }),
      Schema_Struct({
        doubleValue: Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
        ),
      }).annotate({ title: "doubleValue" }),
      Schema_Struct({
        realValue: Schema_Number.annotate({ format: "float" }).check(
          Schema_isFinite(),
        ),
      }).annotate({ title: "realValue" }),
      Schema_Struct({
        stringValue: Schema_String,
      }).annotate({ title: "stringValue" }),
      Schema_Struct({
        blobValue: Schema_String,
      }).annotate({ title: "blobValue" }),
      Schema_Struct({
        arrayValues: Schema_Array(
          Schema_suspend((): Schema_Codec<Value> => Value),
        ),
      }).annotate({ title: "arrayValues" }),
      Schema_Struct({
        structValue: StructValue,
      }).annotate({ title: "structValue" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "Value" }),
);

export type Value =
  | {
      readonly isNull: typeof Schema_Boolean.Type;
    }
  | {
      readonly bitValue: typeof Schema_Boolean.Type;
    }
  | {
      readonly bigIntValue: typeof Schema_Number.Type;
    }
  | {
      readonly intValue: typeof Schema_Number.Type;
    }
  | {
      readonly doubleValue: typeof Schema_Number.Type;
    }
  | {
      readonly realValue: typeof Schema_Number.Type;
    }
  | {
      readonly stringValue: typeof Schema_String.Type;
    }
  | {
      readonly blobValue: typeof Schema_String.Type;
    }
  | {
      readonly arrayValues: ReadonlyArray<Value>;
    }
  | {
      readonly structValue: StructValue;
    };

export const ExecuteStatementResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      records: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_Array(Field))),
      ),
      columnMetadata: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ColumnMetadata)),
      ),
      numberOfRecordsUpdated: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      generatedFields: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Field)),
      ),
      formattedRecords: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }),
);

export type ExecuteStatementResponseContent = {
  readonly records?: ReadonlyArray<ReadonlyArray<Field>>;
  readonly columnMetadata?: ReadonlyArray<ColumnMetadata>;
  readonly numberOfRecordsUpdated?: typeof Schema_Number.Type;
  readonly generatedFields?: ReadonlyArray<Field>;
  readonly formattedRecords?: typeof Schema_String.Type;
};

export const SqlParameter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    value: Schema_optionalKey(optionalRestJsonMember(Field)),
    typeHint: Schema_optionalKey(optionalRestJsonMember(TypeHint)),
  }).annotate({ identifier: "SqlParameter" }),
);

export type SqlParameter = {
  readonly name?: typeof Schema_String.Type;
  readonly value?: Field;
  readonly typeHint?: TypeHint;
};

export const UpdateResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    generatedFields: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Field)),
    ),
  }).annotate({ identifier: "UpdateResult" }),
);

export type UpdateResult = {
  readonly generatedFields?: ReadonlyArray<Field>;
};

export const Record1 = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    values: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Value))),
  }).annotate({ identifier: "Record" }),
);

export type Record1 = {
  readonly values?: ReadonlyArray<Value>;
};

export const BatchExecuteStatementRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      resourceArn: Schema_String.check(
        Schema_isMinCodePoints(11),
        Schema_isMaxCodePoints(570),
      ),
      secretArn: Schema_String.check(
        Schema_isMinCodePoints(11),
        Schema_isMaxCodePoints(570),
      ),
      sql: Schema_String.check(Schema_isMaxCodePoints(65536)),
      database: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(64))),
      ),
      schema: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(64))),
      ),
      parameterSets: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_Array(SqlParameter))),
      ),
      transactionId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(192)),
        ),
      ),
    }),
);

export type BatchExecuteStatementRequest = {
  readonly resourceArn: typeof Schema_String.Type;
  readonly secretArn: typeof Schema_String.Type;
  readonly sql: typeof Schema_String.Type;
  readonly database?: typeof Schema_String.Type;
  readonly schema?: typeof Schema_String.Type;
  readonly parameterSets?: ReadonlyArray<ReadonlyArray<SqlParameter>>;
  readonly transactionId?: typeof Schema_String.Type;
};

export const ExecuteStatementRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinCodePoints(11),
      Schema_isMaxCodePoints(570),
    ),
    secretArn: Schema_String.check(
      Schema_isMinCodePoints(11),
      Schema_isMaxCodePoints(570),
    ),
    sql: Schema_String.check(Schema_isMaxCodePoints(65536)),
    database: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(64))),
    ),
    schema: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(64))),
    ),
    parameters: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(SqlParameter)),
    ),
    transactionId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(192))),
    ),
    includeResultMetadata: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    continueAfterTimeout: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    resultSetOptions: Schema_optionalKey(
      optionalRestJsonMember(ResultSetOptions),
    ),
    formatRecordsAs: Schema_optionalKey(
      optionalRestJsonMember(RecordsFormatType),
    ),
  }),
);

export type ExecuteStatementRequest = {
  readonly resourceArn: typeof Schema_String.Type;
  readonly secretArn: typeof Schema_String.Type;
  readonly sql: typeof Schema_String.Type;
  readonly database?: typeof Schema_String.Type;
  readonly schema?: typeof Schema_String.Type;
  readonly parameters?: ReadonlyArray<SqlParameter>;
  readonly transactionId?: typeof Schema_String.Type;
  readonly includeResultMetadata?: typeof Schema_Boolean.Type;
  readonly continueAfterTimeout?: typeof Schema_Boolean.Type;
  readonly resultSetOptions?: ResultSetOptions;
  readonly formatRecordsAs?: RecordsFormatType;
};

export const BatchExecuteStatementResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      updateResults: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(UpdateResult)),
      ),
    }),
  );

export type BatchExecuteStatementResponseContent = {
  readonly updateResults?: ReadonlyArray<UpdateResult>;
};

export const ResultFrame = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resultSetMetadata: Schema_optionalKey(
      optionalRestJsonMember(ResultSetMetadata),
    ),
    records: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Record1))),
  }).annotate({ identifier: "ResultFrame" }),
);

export type ResultFrame = {
  readonly resultSetMetadata?: ResultSetMetadata;
  readonly records?: ReadonlyArray<Record1>;
};

export const SqlStatementResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resultFrame: Schema_optionalKey(optionalRestJsonMember(ResultFrame)),
    numberOfRecordsUpdated: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "SqlStatementResult" }),
);

export type SqlStatementResult = {
  readonly resultFrame?: ResultFrame;
  readonly numberOfRecordsUpdated?: typeof Schema_Number.Type;
};

export const ExecuteSqlResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sqlStatementResults: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(SqlStatementResult)),
    ),
  }),
);

export type ExecuteSqlResponseContent = {
  readonly sqlStatementResults?: ReadonlyArray<SqlStatementResult>;
};
