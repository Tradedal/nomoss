// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.

import { Schema } from "effect";

export type MapAttributeValue = { readonly [x: string]: AttributeValue };

export const MapAttributeValue = Schema.Record(
  Schema.String,
  Schema.suspend((): Schema.Codec<AttributeValue> => AttributeValue),
).check(
  Schema.isPropertyNames(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(65535).annotate({
        expected: "a string with at most 65535 code points",
      }),
    ),
  ).annotate({
    expected: "an object with property names matching the schema",
    identifier: "MapAttributeValue",
  }),
);

export type AttributeValue =
  | { readonly S: string }
  | { readonly N: string }
  | { readonly B: string }
  | { readonly SS: globalThis.ReadonlyArray<string> }
  | { readonly NS: globalThis.ReadonlyArray<string> }
  | { readonly BS: globalThis.ReadonlyArray<string> }
  | { readonly M: MapAttributeValue }
  | { readonly L: globalThis.ReadonlyArray<AttributeValue> }
  | { readonly NULL: boolean }
  | { readonly BOOL: boolean };

export const AttributeValue = Schema.Union(
  [
    Schema.Struct({ S: Schema.String }).annotate({ title: "S" }),
    Schema.Struct({ N: Schema.String }).annotate({ title: "N" }),
    Schema.Struct({
      B: Schema.String.annotate({ contentEncoding: "byte" }),
    }).annotate({ title: "B" }),
    Schema.Struct({ SS: Schema.Array(Schema.String) }).annotate({
      title: "SS",
    }),
    Schema.Struct({ NS: Schema.Array(Schema.String) }).annotate({
      title: "NS",
    }),
    Schema.Struct({
      BS: Schema.Array(Schema.String.annotate({ contentEncoding: "byte" })),
    }).annotate({ title: "BS" }),
    Schema.Struct({ M: MapAttributeValue }).annotate({ title: "M" }),
    Schema.Struct({
      L: Schema.Array(
        Schema.suspend((): Schema.Codec<AttributeValue> => AttributeValue),
      ),
    }).annotate({ title: "L" }),
    Schema.Struct({ NULL: Schema.Boolean }).annotate({ title: "NULL" }),
    Schema.Struct({ BOOL: Schema.Boolean }).annotate({ title: "BOOL" }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "AttributeValue" });

export type ReturnValuesOnConditionCheckFailure = "ALL_OLD" | "NONE";

export const ReturnValuesOnConditionCheckFailure = Schema.Literals([
  "ALL_OLD",
  "NONE",
]).annotate({ identifier: "ReturnValuesOnConditionCheckFailure" });

export type BatchStatementRequest = {
  readonly Statement: string;
  readonly Parameters?: globalThis.ReadonlyArray<AttributeValue>;
  readonly ConsistentRead?: boolean;
  readonly ReturnValuesOnConditionCheckFailure?: ReturnValuesOnConditionCheckFailure;
};

export const BatchStatementRequest = Schema.Struct({
  Statement: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(8192).annotate({
      expected: "a string with at most 8192 code points",
    }),
  ),
  Parameters: Schema.optionalKey(
    Schema.Array(AttributeValue).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  ConsistentRead: Schema.optionalKey(Schema.Boolean),
  ReturnValuesOnConditionCheckFailure: Schema.optionalKey(
    ReturnValuesOnConditionCheckFailure,
  ),
}).annotate({ identifier: "BatchStatementRequest" });

export type ReturnConsumedCapacity = "INDEXES" | "TOTAL" | "NONE";

export const ReturnConsumedCapacity = Schema.Literals([
  "INDEXES",
  "TOTAL",
  "NONE",
]).annotate({ identifier: "ReturnConsumedCapacity" });

export type BatchStatementErrorCodeEnum =
  | "ConditionalCheckFailed"
  | "ItemCollectionSizeLimitExceeded"
  | "RequestLimitExceeded"
  | "ValidationError"
  | "ProvisionedThroughputExceeded"
  | "TransactionConflict"
  | "ThrottlingError"
  | "InternalServerError"
  | "ResourceNotFound"
  | "AccessDenied"
  | "DuplicateItem";

export const BatchStatementErrorCodeEnum = Schema.Literals([
  "ConditionalCheckFailed",
  "ItemCollectionSizeLimitExceeded",
  "RequestLimitExceeded",
  "ValidationError",
  "ProvisionedThroughputExceeded",
  "TransactionConflict",
  "ThrottlingError",
  "InternalServerError",
  "ResourceNotFound",
  "AccessDenied",
  "DuplicateItem",
]).annotate({ identifier: "BatchStatementErrorCodeEnum" });

export type AttributeMap = { readonly [x: string]: AttributeValue };

export const AttributeMap = Schema.Record(Schema.String, AttributeValue).check(
  Schema.isPropertyNames(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(65535).annotate({
        expected: "a string with at most 65535 code points",
      }),
    ),
  ).annotate({
    expected: "an object with property names matching the schema",
    identifier: "AttributeMap",
  }),
);

export type BatchStatementError = {
  readonly Code?: BatchStatementErrorCodeEnum;
  readonly Message?: string;
  readonly Item?: AttributeMap;
};

export const BatchStatementError = Schema.Struct({
  Code: Schema.optionalKey(BatchStatementErrorCodeEnum),
  Message: Schema.optionalKey(Schema.String),
  Item: Schema.optionalKey(AttributeMap),
}).annotate({ identifier: "BatchStatementError" });

export type BatchStatementResponse = {
  readonly Error?: BatchStatementError;
  readonly TableName?: string;
  readonly Item?: AttributeMap;
};

export const BatchStatementResponse = Schema.Struct({
  Error: Schema.optionalKey(BatchStatementError),
  TableName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9_.-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9_.-]+$",
        }),
      ),
  ),
  Item: Schema.optionalKey(AttributeMap),
}).annotate({ identifier: "BatchStatementResponse" });

export type Capacity = {
  readonly ReadCapacityUnits?: number;
  readonly WriteCapacityUnits?: number;
  readonly CapacityUnits?: number;
};

export const Capacity = Schema.Struct({
  ReadCapacityUnits: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  WriteCapacityUnits: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  CapacityUnits: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "Capacity" });

export type SecondaryIndexesCapacityMap = { readonly [x: string]: Capacity };

export const SecondaryIndexesCapacityMap = Schema.Record(
  Schema.String,
  Capacity,
).check(
  Schema.isPropertyNames(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9_.-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9_.-]+$",
        }),
      ),
  ).annotate({
    expected: "an object with property names matching the schema",
    identifier: "SecondaryIndexesCapacityMap",
  }),
);

export type VectorCapacity = {
  readonly VectorSearchRequestBytes?: number;
  readonly VectorWriteRequestBytes?: number;
};

export const VectorCapacity = Schema.Struct({
  VectorSearchRequestBytes: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  VectorWriteRequestBytes: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "VectorCapacity" });

export type VectorIndexesCapacityMap = { readonly [x: string]: VectorCapacity };

export const VectorIndexesCapacityMap = Schema.Record(
  Schema.String,
  VectorCapacity,
).check(
  Schema.isPropertyNames(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9_.-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9_.-]+$",
        }),
      ),
  ).annotate({
    expected: "an object with property names matching the schema",
    identifier: "VectorIndexesCapacityMap",
  }),
);

export type ConsumedCapacity = {
  readonly TableName?: string;
  readonly CapacityUnits?: number;
  readonly ReadCapacityUnits?: number;
  readonly WriteCapacityUnits?: number;
  readonly Table?: Capacity;
  readonly LocalSecondaryIndexes?: SecondaryIndexesCapacityMap;
  readonly GlobalSecondaryIndexes?: SecondaryIndexesCapacityMap;
  readonly VectorIndexes?: VectorIndexesCapacityMap;
};

export const ConsumedCapacity = Schema.Struct({
  TableName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  CapacityUnits: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  ReadCapacityUnits: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  WriteCapacityUnits: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  Table: Schema.optionalKey(Capacity),
  LocalSecondaryIndexes: Schema.optionalKey(SecondaryIndexesCapacityMap),
  GlobalSecondaryIndexes: Schema.optionalKey(SecondaryIndexesCapacityMap),
  VectorIndexes: Schema.optionalKey(VectorIndexesCapacityMap),
}).annotate({ identifier: "ConsumedCapacity" });

export type ThrottlingReason = {
  readonly reason?: string;
  readonly resource?: string;
};

export const ThrottlingReason = Schema.Struct({
  reason: Schema.optionalKey(Schema.String),
  resource: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "ThrottlingReason" });

export type Key = { readonly [x: string]: AttributeValue };

export const Key = Schema.Record(Schema.String, AttributeValue).check(
  Schema.isPropertyNames(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(65535).annotate({
        expected: "a string with at most 65535 code points",
      }),
    ),
  ).annotate({
    expected: "an object with property names matching the schema",
    identifier: "Key",
  }),
);

export type ExpressionAttributeNameMap = { readonly [x: string]: string };

export const ExpressionAttributeNameMap = Schema.Record(
  Schema.String,
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(65535).annotate({
      expected: "a string with at most 65535 code points",
    }),
  ),
).check(
  Schema.isPropertyNames(Schema.String).annotate({
    expected: "an object with property names matching the schema",
    identifier: "ExpressionAttributeNameMap",
  }),
);

export type KeysAndAttributes = {
  readonly Keys: globalThis.ReadonlyArray<Key>;
  readonly AttributesToGet?: globalThis.ReadonlyArray<string>;
  readonly ConsistentRead?: boolean;
  readonly ProjectionExpression?: string;
  readonly ExpressionAttributeNames?: ExpressionAttributeNameMap;
};

export const KeysAndAttributes = Schema.Struct({
  Keys: Schema.Array(Key)
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(100).annotate({
        expected: "a value with a length of at most 100",
      }),
    ),
  AttributesToGet: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(65535).annotate({
          expected: "a string with at most 65535 code points",
        }),
      ),
    ).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  ConsistentRead: Schema.optionalKey(Schema.Boolean),
  ProjectionExpression: Schema.optionalKey(Schema.String),
  ExpressionAttributeNames: Schema.optionalKey(ExpressionAttributeNameMap),
}).annotate({ identifier: "KeysAndAttributes" });

export type BatchGetRequestMap = { readonly [x: string]: KeysAndAttributes };

export const BatchGetRequestMap = Schema.Record(
  Schema.String,
  KeysAndAttributes,
)
  .check(
    Schema.isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
    }),
  )
  .check(
    Schema.isMaxProperties(100).annotate({
      expected: "a value with at most 100 entries",
    }),
  )
  .check(
    Schema.isPropertyNames(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      ),
    ).annotate({
      expected: "an object with property names matching the schema",
      identifier: "BatchGetRequestMap",
    }),
  );

export type BatchGetResponseMap = {
  readonly [x: string]: globalThis.ReadonlyArray<AttributeMap>;
};

export const BatchGetResponseMap = Schema.Record(
  Schema.String,
  Schema.Array(AttributeMap),
).check(
  Schema.isPropertyNames(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ).annotate({
    expected: "an object with property names matching the schema",
    identifier: "BatchGetResponseMap",
  }),
);

export type PutItemInputAttributeMap = { readonly [x: string]: AttributeValue };

export const PutItemInputAttributeMap = Schema.Record(
  Schema.String,
  AttributeValue,
).check(
  Schema.isPropertyNames(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(65535).annotate({
        expected: "a string with at most 65535 code points",
      }),
    ),
  ).annotate({
    expected: "an object with property names matching the schema",
    identifier: "PutItemInputAttributeMap",
  }),
);

export type PutRequest = { readonly Item: PutItemInputAttributeMap };

export const PutRequest = Schema.Struct({
  Item: PutItemInputAttributeMap,
}).annotate({ identifier: "PutRequest" });

export type DeleteRequest = { readonly Key: Key };

export const DeleteRequest = Schema.Struct({ Key: Key }).annotate({
  identifier: "DeleteRequest",
});

export type WriteRequest = {
  readonly PutRequest?: PutRequest;
  readonly DeleteRequest?: DeleteRequest;
};

export const WriteRequest = Schema.Struct({
  PutRequest: Schema.optionalKey(PutRequest),
  DeleteRequest: Schema.optionalKey(DeleteRequest),
}).annotate({ identifier: "WriteRequest" });

export type BatchWriteItemRequestMap = {
  readonly [x: string]: globalThis.ReadonlyArray<WriteRequest>;
};

export const BatchWriteItemRequestMap = Schema.Record(
  Schema.String,
  Schema.Array(WriteRequest)
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(25).annotate({
        expected: "a value with a length of at most 25",
      }),
    ),
)
  .check(
    Schema.isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
    }),
  )
  .check(
    Schema.isMaxProperties(25).annotate({
      expected: "a value with at most 25 entries",
    }),
  )
  .check(
    Schema.isPropertyNames(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      ),
    ).annotate({
      expected: "an object with property names matching the schema",
      identifier: "BatchWriteItemRequestMap",
    }),
  );

export type ReturnItemCollectionMetrics = "SIZE" | "NONE";

export const ReturnItemCollectionMetrics = Schema.Literals([
  "SIZE",
  "NONE",
]).annotate({ identifier: "ReturnItemCollectionMetrics" });

export type ItemCollectionKeyAttributeMap = {
  readonly [x: string]: AttributeValue;
};

export const ItemCollectionKeyAttributeMap = Schema.Record(
  Schema.String,
  AttributeValue,
).check(
  Schema.isPropertyNames(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(65535).annotate({
        expected: "a string with at most 65535 code points",
      }),
    ),
  ).annotate({
    expected: "an object with property names matching the schema",
    identifier: "ItemCollectionKeyAttributeMap",
  }),
);

export type ItemCollectionMetrics = {
  readonly ItemCollectionKey?: ItemCollectionKeyAttributeMap;
  readonly SizeEstimateRangeGB?: globalThis.ReadonlyArray<number>;
};

export const ItemCollectionMetrics = Schema.Struct({
  ItemCollectionKey: Schema.optionalKey(ItemCollectionKeyAttributeMap),
  SizeEstimateRangeGB: Schema.optionalKey(
    Schema.Array(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
}).annotate({ identifier: "ItemCollectionMetrics" });

export type ItemCollectionMetricsPerTable = {
  readonly [x: string]: globalThis.ReadonlyArray<ItemCollectionMetrics>;
};

export const ItemCollectionMetricsPerTable = Schema.Record(
  Schema.String,
  Schema.Array(ItemCollectionMetrics),
).check(
  Schema.isPropertyNames(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ).annotate({
    expected: "an object with property names matching the schema",
    identifier: "ItemCollectionMetricsPerTable",
  }),
);

export type BackupStatus = "CREATING" | "DELETED" | "AVAILABLE";

export const BackupStatus = Schema.Literals([
  "CREATING",
  "DELETED",
  "AVAILABLE",
]).annotate({ identifier: "BackupStatus" });

export type BackupType = "USER" | "SYSTEM" | "AWS_BACKUP";

export const BackupType = Schema.Literals([
  "USER",
  "SYSTEM",
  "AWS_BACKUP",
]).annotate({ identifier: "BackupType" });

export type BackupDetails = {
  readonly BackupArn: string;
  readonly BackupName: string;
  readonly BackupSizeBytes?: number;
  readonly BackupStatus: BackupStatus;
  readonly BackupType: BackupType;
  readonly BackupCreationDateTime: number;
  readonly BackupExpiryDateTime?: number;
};

export const BackupDetails = Schema.Struct({
  BackupArn: Schema.String.check(
    Schema.isMinCodePoints(37).annotate({
      expected: "a string with at least 37 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
  ),
  BackupName: Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9_.-]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9_.-]+$",
      }),
    ),
  BackupSizeBytes: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  BackupStatus: BackupStatus,
  BackupType: BackupType,
  BackupCreationDateTime: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
  BackupExpiryDateTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "BackupDetails" });

export type Replica = { readonly RegionName?: string };

export const Replica = Schema.Struct({
  RegionName: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "Replica" });

export type ReplicaStatus =
  | "CREATING"
  | "CREATION_FAILED"
  | "UPDATING"
  | "DELETING"
  | "ACTIVE"
  | "REGION_DISABLED"
  | "INACCESSIBLE_ENCRYPTION_CREDENTIALS"
  | "ARCHIVING"
  | "ARCHIVED"
  | "REPLICATION_NOT_AUTHORIZED";

export const ReplicaStatus = Schema.Literals([
  "CREATING",
  "CREATION_FAILED",
  "UPDATING",
  "DELETING",
  "ACTIVE",
  "REGION_DISABLED",
  "INACCESSIBLE_ENCRYPTION_CREDENTIALS",
  "ARCHIVING",
  "ARCHIVED",
  "REPLICATION_NOT_AUTHORIZED",
]).annotate({ identifier: "ReplicaStatus" });

export type ProvisionedThroughputOverride = {
  readonly ReadCapacityUnits?: number;
};

export const ProvisionedThroughputOverride = Schema.Struct({
  ReadCapacityUnits: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
  ),
}).annotate({ identifier: "ProvisionedThroughputOverride" });

export type OnDemandThroughputOverride = {
  readonly MaxReadRequestUnits?: number;
};

export const OnDemandThroughputOverride = Schema.Struct({
  MaxReadRequestUnits: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
}).annotate({ identifier: "OnDemandThroughputOverride" });

export type TableStatus =
  | "CREATING"
  | "UPDATING"
  | "DELETING"
  | "ACTIVE"
  | "INACCESSIBLE_ENCRYPTION_CREDENTIALS"
  | "ARCHIVING"
  | "ARCHIVED"
  | "REPLICATION_NOT_AUTHORIZED";

export const TableStatus = Schema.Literals([
  "CREATING",
  "UPDATING",
  "DELETING",
  "ACTIVE",
  "INACCESSIBLE_ENCRYPTION_CREDENTIALS",
  "ARCHIVING",
  "ARCHIVED",
  "REPLICATION_NOT_AUTHORIZED",
]).annotate({ identifier: "TableStatus" });

export type TableWarmThroughputDescription = {
  readonly ReadUnitsPerSecond?: number;
  readonly WriteUnitsPerSecond?: number;
  readonly Status?: TableStatus;
};

export const TableWarmThroughputDescription = Schema.Struct({
  ReadUnitsPerSecond: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
  ),
  WriteUnitsPerSecond: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
  ),
  Status: Schema.optionalKey(TableStatus),
}).annotate({ identifier: "TableWarmThroughputDescription" });

export type IndexStatus = "CREATING" | "UPDATING" | "DELETING" | "ACTIVE";

export const IndexStatus = Schema.Literals([
  "CREATING",
  "UPDATING",
  "DELETING",
  "ACTIVE",
]).annotate({ identifier: "IndexStatus" });

export type GlobalSecondaryIndexWarmThroughputDescription = {
  readonly ReadUnitsPerSecond?: number;
  readonly WriteUnitsPerSecond?: number;
  readonly Status?: IndexStatus;
};

export const GlobalSecondaryIndexWarmThroughputDescription = Schema.Struct({
  ReadUnitsPerSecond: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
  ),
  WriteUnitsPerSecond: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
  ),
  Status: Schema.optionalKey(IndexStatus),
}).annotate({ identifier: "GlobalSecondaryIndexWarmThroughputDescription" });

export type ReplicaGlobalSecondaryIndexDescription = {
  readonly IndexName?: string;
  readonly ProvisionedThroughputOverride?: ProvisionedThroughputOverride;
  readonly OnDemandThroughputOverride?: OnDemandThroughputOverride;
  readonly WarmThroughput?: GlobalSecondaryIndexWarmThroughputDescription;
};

export const ReplicaGlobalSecondaryIndexDescription = Schema.Struct({
  IndexName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9_.-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9_.-]+$",
        }),
      ),
  ),
  ProvisionedThroughputOverride: Schema.optionalKey(
    ProvisionedThroughputOverride,
  ),
  OnDemandThroughputOverride: Schema.optionalKey(OnDemandThroughputOverride),
  WarmThroughput: Schema.optionalKey(
    GlobalSecondaryIndexWarmThroughputDescription,
  ),
}).annotate({ identifier: "ReplicaGlobalSecondaryIndexDescription" });

export type TableClass = "STANDARD" | "STANDARD_INFREQUENT_ACCESS";

export const TableClass = Schema.Literals([
  "STANDARD",
  "STANDARD_INFREQUENT_ACCESS",
]).annotate({ identifier: "TableClass" });

export type TableClassSummary = {
  readonly TableClass?: TableClass;
  readonly LastUpdateDateTime?: number;
};

export const TableClassSummary = Schema.Struct({
  TableClass: Schema.optionalKey(TableClass),
  LastUpdateDateTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "TableClassSummary" });

export type GlobalTableSettingsReplicationMode =
  | "ENABLED"
  | "DISABLED"
  | "ENABLED_WITH_OVERRIDES";

export const GlobalTableSettingsReplicationMode = Schema.Literals([
  "ENABLED",
  "DISABLED",
  "ENABLED_WITH_OVERRIDES",
]).annotate({ identifier: "GlobalTableSettingsReplicationMode" });

export type ReplicaDescription = {
  readonly RegionName?: string;
  readonly ReplicaStatus?: ReplicaStatus;
  readonly ReplicaArn?: string;
  readonly ReplicaStatusDescription?: string;
  readonly ReplicaStatusPercentProgress?: string;
  readonly KMSMasterKeyId?: string;
  readonly ProvisionedThroughputOverride?: ProvisionedThroughputOverride;
  readonly OnDemandThroughputOverride?: OnDemandThroughputOverride;
  readonly WarmThroughput?: TableWarmThroughputDescription;
  readonly GlobalSecondaryIndexes?: globalThis.ReadonlyArray<ReplicaGlobalSecondaryIndexDescription>;
  readonly ReplicaInaccessibleDateTime?: number;
  readonly ReplicaTableClassSummary?: TableClassSummary;
  readonly GlobalTableSettingsReplicationMode?: GlobalTableSettingsReplicationMode;
};

export const ReplicaDescription = Schema.Struct({
  RegionName: Schema.optionalKey(Schema.String),
  ReplicaStatus: Schema.optionalKey(ReplicaStatus),
  ReplicaArn: Schema.optionalKey(Schema.String),
  ReplicaStatusDescription: Schema.optionalKey(Schema.String),
  ReplicaStatusPercentProgress: Schema.optionalKey(Schema.String),
  KMSMasterKeyId: Schema.optionalKey(Schema.String),
  ProvisionedThroughputOverride: Schema.optionalKey(
    ProvisionedThroughputOverride,
  ),
  OnDemandThroughputOverride: Schema.optionalKey(OnDemandThroughputOverride),
  WarmThroughput: Schema.optionalKey(TableWarmThroughputDescription),
  GlobalSecondaryIndexes: Schema.optionalKey(
    Schema.Array(ReplicaGlobalSecondaryIndexDescription),
  ),
  ReplicaInaccessibleDateTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  ReplicaTableClassSummary: Schema.optionalKey(TableClassSummary),
  GlobalTableSettingsReplicationMode: Schema.optionalKey(
    GlobalTableSettingsReplicationMode,
  ),
}).annotate({ identifier: "ReplicaDescription" });

export type GlobalTableStatus = "CREATING" | "ACTIVE" | "DELETING" | "UPDATING";

export const GlobalTableStatus = Schema.Literals([
  "CREATING",
  "ACTIVE",
  "DELETING",
  "UPDATING",
]).annotate({ identifier: "GlobalTableStatus" });

export type GlobalTableDescription = {
  readonly ReplicationGroup?: globalThis.ReadonlyArray<ReplicaDescription>;
  readonly GlobalTableArn?: string;
  readonly CreationDateTime?: number;
  readonly GlobalTableStatus?: GlobalTableStatus;
  readonly GlobalTableName?: string;
};

export const GlobalTableDescription = Schema.Struct({
  ReplicationGroup: Schema.optionalKey(Schema.Array(ReplicaDescription)),
  GlobalTableArn: Schema.optionalKey(Schema.String),
  CreationDateTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  GlobalTableStatus: Schema.optionalKey(GlobalTableStatus),
  GlobalTableName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9_.-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9_.-]+$",
        }),
      ),
  ),
}).annotate({ identifier: "GlobalTableDescription" });

export type ScalarAttributeType = "S" | "N" | "B";

export const ScalarAttributeType = Schema.Literals(["S", "N", "B"]).annotate({
  identifier: "ScalarAttributeType",
});

export type AttributeDefinition = {
  readonly AttributeName: string;
  readonly AttributeType: ScalarAttributeType;
};

export const AttributeDefinition = Schema.Struct({
  AttributeName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
  ),
  AttributeType: ScalarAttributeType,
}).annotate({ identifier: "AttributeDefinition" });

export type KeyType = "HASH" | "RANGE";

export const KeyType = Schema.Literals(["HASH", "RANGE"]).annotate({
  identifier: "KeyType",
});

export type KeySchemaElement = {
  readonly AttributeName: string;
  readonly KeyType: KeyType;
};

export const KeySchemaElement = Schema.Struct({
  AttributeName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
  ),
  KeyType: KeyType,
}).annotate({ identifier: "KeySchemaElement" });

export type ProjectionType = "ALL" | "KEYS_ONLY" | "INCLUDE";

export const ProjectionType = Schema.Literals([
  "ALL",
  "KEYS_ONLY",
  "INCLUDE",
]).annotate({ identifier: "ProjectionType" });

export type Projection = {
  readonly ProjectionType?: ProjectionType;
  readonly NonKeyAttributes?: globalThis.ReadonlyArray<string>;
};

export const Projection = Schema.Struct({
  ProjectionType: Schema.optionalKey(ProjectionType),
  NonKeyAttributes: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      ),
    )
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(20).annotate({
          expected: "a value with a length of at most 20",
        }),
      ),
  ),
}).annotate({ identifier: "Projection" });

export type LocalSecondaryIndex = {
  readonly IndexName: string;
  readonly KeySchema: globalThis.ReadonlyArray<KeySchemaElement>;
  readonly Projection: Projection;
};

export const LocalSecondaryIndex = Schema.Struct({
  IndexName: Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9_.-]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9_.-]+$",
      }),
    ),
  KeySchema: Schema.Array(KeySchemaElement).check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
  Projection: Projection,
}).annotate({ identifier: "LocalSecondaryIndex" });

export type ProvisionedThroughput = {
  readonly ReadCapacityUnits: number;
  readonly WriteCapacityUnits: number;
};

export const ProvisionedThroughput = Schema.Struct({
  ReadCapacityUnits: Schema.Number.annotate({ format: "int64" })
    .check(Schema.isInt().annotate({ expected: "an integer" }))
    .check(
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
  WriteCapacityUnits: Schema.Number.annotate({ format: "int64" })
    .check(Schema.isInt().annotate({ expected: "an integer" }))
    .check(
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
}).annotate({ identifier: "ProvisionedThroughput" });

export type OnDemandThroughput = {
  readonly MaxReadRequestUnits?: number;
  readonly MaxWriteRequestUnits?: number;
};

export const OnDemandThroughput = Schema.Struct({
  MaxReadRequestUnits: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  MaxWriteRequestUnits: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
}).annotate({ identifier: "OnDemandThroughput" });

export type WarmThroughput = {
  readonly ReadUnitsPerSecond?: number;
  readonly WriteUnitsPerSecond?: number;
};

export const WarmThroughput = Schema.Struct({
  ReadUnitsPerSecond: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  WriteUnitsPerSecond: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
}).annotate({ identifier: "WarmThroughput" });

export type GlobalSecondaryIndex = {
  readonly IndexName: string;
  readonly KeySchema: globalThis.ReadonlyArray<KeySchemaElement>;
  readonly Projection: Projection;
  readonly ProvisionedThroughput?: ProvisionedThroughput;
  readonly OnDemandThroughput?: OnDemandThroughput;
  readonly WarmThroughput?: WarmThroughput;
};

export const GlobalSecondaryIndex = Schema.Struct({
  IndexName: Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9_.-]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9_.-]+$",
      }),
    ),
  KeySchema: Schema.Array(KeySchemaElement).check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
  Projection: Projection,
  ProvisionedThroughput: Schema.optionalKey(ProvisionedThroughput),
  OnDemandThroughput: Schema.optionalKey(OnDemandThroughput),
  WarmThroughput: Schema.optionalKey(WarmThroughput),
}).annotate({ identifier: "GlobalSecondaryIndex" });

export type BillingMode = "PROVISIONED" | "PAY_PER_REQUEST";

export const BillingMode = Schema.Literals([
  "PROVISIONED",
  "PAY_PER_REQUEST",
]).annotate({ identifier: "BillingMode" });

export type StreamViewType =
  | "NEW_IMAGE"
  | "OLD_IMAGE"
  | "NEW_AND_OLD_IMAGES"
  | "KEYS_ONLY";

export const StreamViewType = Schema.Literals([
  "NEW_IMAGE",
  "OLD_IMAGE",
  "NEW_AND_OLD_IMAGES",
  "KEYS_ONLY",
]).annotate({ identifier: "StreamViewType" });

export type StreamSpecification = {
  readonly StreamEnabled: boolean;
  readonly StreamViewType?: StreamViewType;
};

export const StreamSpecification = Schema.Struct({
  StreamEnabled: Schema.Boolean,
  StreamViewType: Schema.optionalKey(StreamViewType),
}).annotate({ identifier: "StreamSpecification" });

export type SSEType = "AES256" | "KMS";

export const SSEType = Schema.Literals(["AES256", "KMS"]).annotate({
  identifier: "SSEType",
});

export type SSESpecification = {
  readonly Enabled?: boolean;
  readonly SSEType?: SSEType;
  readonly KMSMasterKeyId?: string;
};

export const SSESpecification = Schema.Struct({
  Enabled: Schema.optionalKey(Schema.Boolean),
  SSEType: Schema.optionalKey(SSEType),
  KMSMasterKeyId: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "SSESpecification" });

export type Tag = { readonly Key: string; readonly Value: string };

export const Tag = Schema.Struct({
  Key: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
  ),
  Value: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
}).annotate({ identifier: "Tag" });

export type VectorAttributeDefinition = { readonly AttributeName: string };

export const VectorAttributeDefinition = Schema.Struct({
  AttributeName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
  ),
}).annotate({ identifier: "VectorAttributeDefinition" });

export type SearchSchemaElementType = "HASH" | "INLINE_FILTER";

export const SearchSchemaElementType = Schema.Literals([
  "HASH",
  "INLINE_FILTER",
]).annotate({ identifier: "SearchSchemaElementType" });

export type SearchSchemaElement = {
  readonly AttributeName: string;
  readonly SearchSchemaElementType: SearchSchemaElementType;
};

export const SearchSchemaElement = Schema.Struct({
  AttributeName: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(65535).annotate({
      expected: "a string with at most 65535 code points",
    }),
  ),
  SearchSchemaElementType: SearchSchemaElementType,
}).annotate({ identifier: "SearchSchemaElement" });

export type VectorDistanceFunction = "COSINE" | "DOT_PRODUCT" | "EUCLIDEAN";

export const VectorDistanceFunction = Schema.Literals([
  "COSINE",
  "DOT_PRODUCT",
  "EUCLIDEAN",
]).annotate({ identifier: "VectorDistanceFunction" });

export type VectorIndex = {
  readonly IndexName: string;
  readonly VectorAttribute: VectorAttributeDefinition;
  readonly SearchSchema?: globalThis.ReadonlyArray<SearchSchemaElement>;
  readonly Projection: Projection;
  readonly Dimensions: number;
  readonly DistanceFunction: VectorDistanceFunction;
};

export const VectorIndex = Schema.Struct({
  IndexName: Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9_.-]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9_.-]+$",
      }),
    ),
  VectorAttribute: VectorAttributeDefinition,
  SearchSchema: Schema.optionalKey(
    Schema.Array(SearchSchemaElement).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  Projection: Projection,
  Dimensions: Schema.Number.annotate({ format: "int64" })
    .check(Schema.isInt().annotate({ expected: "an integer" }))
    .check(
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
  DistanceFunction: VectorDistanceFunction,
}).annotate({ identifier: "VectorIndex" });

export type ProvisionedThroughputDescription = {
  readonly LastIncreaseDateTime?: number;
  readonly LastDecreaseDateTime?: number;
  readonly NumberOfDecreasesToday?: number;
  readonly ReadCapacityUnits?: number;
  readonly WriteCapacityUnits?: number;
};

export const ProvisionedThroughputDescription = Schema.Struct({
  LastIncreaseDateTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  LastDecreaseDateTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  NumberOfDecreasesToday: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
  ),
  ReadCapacityUnits: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  WriteCapacityUnits: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
}).annotate({ identifier: "ProvisionedThroughputDescription" });

export type BillingModeSummary = {
  readonly BillingMode?: BillingMode;
  readonly LastUpdateToPayPerRequestDateTime?: number;
};

export const BillingModeSummary = Schema.Struct({
  BillingMode: Schema.optionalKey(BillingMode),
  LastUpdateToPayPerRequestDateTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "BillingModeSummary" });

export type LocalSecondaryIndexDescription = {
  readonly IndexName?: string;
  readonly KeySchema?: globalThis.ReadonlyArray<KeySchemaElement>;
  readonly Projection?: Projection;
  readonly IndexSizeBytes?: number;
  readonly ItemCount?: number;
  readonly IndexArn?: string;
};

export const LocalSecondaryIndexDescription = Schema.Struct({
  IndexName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9_.-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9_.-]+$",
        }),
      ),
  ),
  KeySchema: Schema.optionalKey(
    Schema.Array(KeySchemaElement).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  Projection: Schema.optionalKey(Projection),
  IndexSizeBytes: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  ItemCount: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  IndexArn: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "LocalSecondaryIndexDescription" });

export type GlobalSecondaryIndexDescription = {
  readonly IndexName?: string;
  readonly KeySchema?: globalThis.ReadonlyArray<KeySchemaElement>;
  readonly Projection?: Projection;
  readonly IndexStatus?: IndexStatus;
  readonly Backfilling?: boolean;
  readonly ProvisionedThroughput?: ProvisionedThroughputDescription;
  readonly IndexSizeBytes?: number;
  readonly ItemCount?: number;
  readonly IndexArn?: string;
  readonly OnDemandThroughput?: OnDemandThroughput;
  readonly WarmThroughput?: GlobalSecondaryIndexWarmThroughputDescription;
};

export const GlobalSecondaryIndexDescription = Schema.Struct({
  IndexName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9_.-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9_.-]+$",
        }),
      ),
  ),
  KeySchema: Schema.optionalKey(
    Schema.Array(KeySchemaElement).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  Projection: Schema.optionalKey(Projection),
  IndexStatus: Schema.optionalKey(IndexStatus),
  Backfilling: Schema.optionalKey(Schema.Boolean),
  ProvisionedThroughput: Schema.optionalKey(ProvisionedThroughputDescription),
  IndexSizeBytes: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  ItemCount: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  IndexArn: Schema.optionalKey(Schema.String),
  OnDemandThroughput: Schema.optionalKey(OnDemandThroughput),
  WarmThroughput: Schema.optionalKey(
    GlobalSecondaryIndexWarmThroughputDescription,
  ),
}).annotate({ identifier: "GlobalSecondaryIndexDescription" });

export type WitnessStatus = "CREATING" | "DELETING" | "ACTIVE";

export const WitnessStatus = Schema.Literals([
  "CREATING",
  "DELETING",
  "ACTIVE",
]).annotate({ identifier: "WitnessStatus" });

export type GlobalTableWitnessDescription = {
  readonly RegionName?: string;
  readonly WitnessStatus?: WitnessStatus;
};

export const GlobalTableWitnessDescription = Schema.Struct({
  RegionName: Schema.optionalKey(Schema.String),
  WitnessStatus: Schema.optionalKey(WitnessStatus),
}).annotate({ identifier: "GlobalTableWitnessDescription" });

export type RestoreSummary = {
  readonly SourceBackupArn?: string;
  readonly SourceTableArn?: string;
  readonly RestoreDateTime: number;
  readonly RestoreInProgress: boolean;
};

export const RestoreSummary = Schema.Struct({
  SourceBackupArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(37).annotate({
        expected: "a string with at least 37 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  SourceTableArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  RestoreDateTime: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
  RestoreInProgress: Schema.Boolean,
}).annotate({ identifier: "RestoreSummary" });

export type SSEStatus =
  | "ENABLING"
  | "ENABLED"
  | "DISABLING"
  | "DISABLED"
  | "UPDATING";

export const SSEStatus = Schema.Literals([
  "ENABLING",
  "ENABLED",
  "DISABLING",
  "DISABLED",
  "UPDATING",
]).annotate({ identifier: "SSEStatus" });

export type SSEDescription = {
  readonly Status?: SSEStatus;
  readonly SSEType?: SSEType;
  readonly KMSMasterKeyArn?: string;
  readonly InaccessibleEncryptionDateTime?: number;
};

export const SSEDescription = Schema.Struct({
  Status: Schema.optionalKey(SSEStatus),
  SSEType: Schema.optionalKey(SSEType),
  KMSMasterKeyArn: Schema.optionalKey(Schema.String),
  InaccessibleEncryptionDateTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "SSEDescription" });

export type ArchivalSummary = {
  readonly ArchivalDateTime?: number;
  readonly ArchivalReason?: string;
  readonly ArchivalBackupArn?: string;
};

export const ArchivalSummary = Schema.Struct({
  ArchivalDateTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  ArchivalReason: Schema.optionalKey(Schema.String),
  ArchivalBackupArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(37).annotate({
        expected: "a string with at least 37 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
}).annotate({ identifier: "ArchivalSummary" });

export type MultiRegionConsistency = "EVENTUAL" | "STRONG";

export const MultiRegionConsistency = Schema.Literals([
  "EVENTUAL",
  "STRONG",
]).annotate({ identifier: "MultiRegionConsistency" });

export type VectorIndexDescription = {
  readonly IndexName?: string;
  readonly SearchSchema?: globalThis.ReadonlyArray<SearchSchemaElement>;
  readonly Projection?: Projection;
  readonly VectorAttribute?: VectorAttributeDefinition;
  readonly Dimensions?: number;
  readonly DistanceFunction?: VectorDistanceFunction;
  readonly IndexStatus?: IndexStatus;
  readonly Backfilling?: boolean;
  readonly IndexSizeBytes?: number;
  readonly ItemCount?: number;
  readonly IndexArn?: string;
};

export const VectorIndexDescription = Schema.Struct({
  IndexName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9_.-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9_.-]+$",
        }),
      ),
  ),
  SearchSchema: Schema.optionalKey(
    Schema.Array(SearchSchemaElement).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  Projection: Schema.optionalKey(Projection),
  VectorAttribute: Schema.optionalKey(VectorAttributeDefinition),
  Dimensions: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
  ),
  DistanceFunction: Schema.optionalKey(VectorDistanceFunction),
  IndexStatus: Schema.optionalKey(IndexStatus),
  Backfilling: Schema.optionalKey(Schema.Boolean),
  IndexSizeBytes: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  ItemCount: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  IndexArn: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "VectorIndexDescription" });

export type TableDescription = {
  readonly AttributeDefinitions?: globalThis.ReadonlyArray<AttributeDefinition>;
  readonly TableName?: string;
  readonly KeySchema?: globalThis.ReadonlyArray<KeySchemaElement>;
  readonly TableStatus?: TableStatus;
  readonly CreationDateTime?: number;
  readonly ProvisionedThroughput?: ProvisionedThroughputDescription;
  readonly TableSizeBytes?: number;
  readonly ItemCount?: number;
  readonly TableArn?: string;
  readonly TableId?: string;
  readonly BillingModeSummary?: BillingModeSummary;
  readonly LocalSecondaryIndexes?: globalThis.ReadonlyArray<LocalSecondaryIndexDescription>;
  readonly GlobalSecondaryIndexes?: globalThis.ReadonlyArray<GlobalSecondaryIndexDescription>;
  readonly StreamSpecification?: StreamSpecification;
  readonly LatestStreamLabel?: string;
  readonly LatestStreamArn?: string;
  readonly GlobalTableVersion?: string;
  readonly Replicas?: globalThis.ReadonlyArray<ReplicaDescription>;
  readonly GlobalTableWitnesses?: globalThis.ReadonlyArray<GlobalTableWitnessDescription>;
  readonly GlobalTableSettingsReplicationMode?: GlobalTableSettingsReplicationMode;
  readonly RestoreSummary?: RestoreSummary;
  readonly SSEDescription?: SSEDescription;
  readonly ArchivalSummary?: ArchivalSummary;
  readonly TableClassSummary?: TableClassSummary;
  readonly DeletionProtectionEnabled?: boolean;
  readonly DisassociationProtectionEnabled?: boolean;
  readonly OnDemandThroughput?: OnDemandThroughput;
  readonly WarmThroughput?: TableWarmThroughputDescription;
  readonly MultiRegionConsistency?: MultiRegionConsistency;
  readonly VectorIndexes?: globalThis.ReadonlyArray<VectorIndexDescription>;
};

export const TableDescription = Schema.Struct({
  AttributeDefinitions: Schema.optionalKey(Schema.Array(AttributeDefinition)),
  TableName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9_.-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9_.-]+$",
        }),
      ),
  ),
  KeySchema: Schema.optionalKey(
    Schema.Array(KeySchemaElement).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  TableStatus: Schema.optionalKey(TableStatus),
  CreationDateTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  ProvisionedThroughput: Schema.optionalKey(ProvisionedThroughputDescription),
  TableSizeBytes: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  ItemCount: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  TableArn: Schema.optionalKey(Schema.String),
  TableId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
      }),
    ),
  ),
  BillingModeSummary: Schema.optionalKey(BillingModeSummary),
  LocalSecondaryIndexes: Schema.optionalKey(
    Schema.Array(LocalSecondaryIndexDescription),
  ),
  GlobalSecondaryIndexes: Schema.optionalKey(
    Schema.Array(GlobalSecondaryIndexDescription),
  ),
  StreamSpecification: Schema.optionalKey(StreamSpecification),
  LatestStreamLabel: Schema.optionalKey(Schema.String),
  LatestStreamArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(37).annotate({
        expected: "a string with at least 37 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  GlobalTableVersion: Schema.optionalKey(Schema.String),
  Replicas: Schema.optionalKey(Schema.Array(ReplicaDescription)),
  GlobalTableWitnesses: Schema.optionalKey(
    Schema.Array(GlobalTableWitnessDescription),
  ),
  GlobalTableSettingsReplicationMode: Schema.optionalKey(
    GlobalTableSettingsReplicationMode,
  ),
  RestoreSummary: Schema.optionalKey(RestoreSummary),
  SSEDescription: Schema.optionalKey(SSEDescription),
  ArchivalSummary: Schema.optionalKey(ArchivalSummary),
  TableClassSummary: Schema.optionalKey(TableClassSummary),
  DeletionProtectionEnabled: Schema.optionalKey(Schema.Boolean),
  DisassociationProtectionEnabled: Schema.optionalKey(Schema.Boolean),
  OnDemandThroughput: Schema.optionalKey(OnDemandThroughput),
  WarmThroughput: Schema.optionalKey(TableWarmThroughputDescription),
  MultiRegionConsistency: Schema.optionalKey(MultiRegionConsistency),
  VectorIndexes: Schema.optionalKey(Schema.Array(VectorIndexDescription)),
}).annotate({ identifier: "TableDescription" });

export type SourceTableDetails = {
  readonly TableName: string;
  readonly TableId: string;
  readonly TableArn?: string;
  readonly TableSizeBytes?: number;
  readonly KeySchema: globalThis.ReadonlyArray<KeySchemaElement>;
  readonly TableCreationDateTime: number;
  readonly ProvisionedThroughput: ProvisionedThroughput;
  readonly OnDemandThroughput?: OnDemandThroughput;
  readonly ItemCount?: number;
  readonly BillingMode?: BillingMode;
};

export const SourceTableDetails = Schema.Struct({
  TableName: Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9_.-]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9_.-]+$",
      }),
    ),
  TableId: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
    }),
  ),
  TableArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  TableSizeBytes: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  KeySchema: Schema.Array(KeySchemaElement).check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
  TableCreationDateTime: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
  ProvisionedThroughput: ProvisionedThroughput,
  OnDemandThroughput: Schema.optionalKey(OnDemandThroughput),
  ItemCount: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  BillingMode: Schema.optionalKey(BillingMode),
}).annotate({ identifier: "SourceTableDetails" });

export type LocalSecondaryIndexInfo = {
  readonly IndexName?: string;
  readonly KeySchema?: globalThis.ReadonlyArray<KeySchemaElement>;
  readonly Projection?: Projection;
};

export const LocalSecondaryIndexInfo = Schema.Struct({
  IndexName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9_.-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9_.-]+$",
        }),
      ),
  ),
  KeySchema: Schema.optionalKey(
    Schema.Array(KeySchemaElement).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  Projection: Schema.optionalKey(Projection),
}).annotate({ identifier: "LocalSecondaryIndexInfo" });

export type GlobalSecondaryIndexInfo = {
  readonly IndexName?: string;
  readonly KeySchema?: globalThis.ReadonlyArray<KeySchemaElement>;
  readonly Projection?: Projection;
  readonly ProvisionedThroughput?: ProvisionedThroughput;
  readonly OnDemandThroughput?: OnDemandThroughput;
};

export const GlobalSecondaryIndexInfo = Schema.Struct({
  IndexName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9_.-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9_.-]+$",
        }),
      ),
  ),
  KeySchema: Schema.optionalKey(
    Schema.Array(KeySchemaElement).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  Projection: Schema.optionalKey(Projection),
  ProvisionedThroughput: Schema.optionalKey(ProvisionedThroughput),
  OnDemandThroughput: Schema.optionalKey(OnDemandThroughput),
}).annotate({ identifier: "GlobalSecondaryIndexInfo" });

export type TimeToLiveStatus =
  | "ENABLING"
  | "DISABLING"
  | "ENABLED"
  | "DISABLED";

export const TimeToLiveStatus = Schema.Literals([
  "ENABLING",
  "DISABLING",
  "ENABLED",
  "DISABLED",
]).annotate({ identifier: "TimeToLiveStatus" });

export type TimeToLiveDescription = {
  readonly TimeToLiveStatus?: TimeToLiveStatus;
  readonly AttributeName?: string;
};

export const TimeToLiveDescription = Schema.Struct({
  TimeToLiveStatus: Schema.optionalKey(TimeToLiveStatus),
  AttributeName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    ),
  ),
}).annotate({ identifier: "TimeToLiveDescription" });

export type VectorIndexInfo = {
  readonly IndexName?: string;
  readonly VectorAttribute?: VectorAttributeDefinition;
  readonly SearchSchema?: globalThis.ReadonlyArray<SearchSchemaElement>;
  readonly Projection?: Projection;
  readonly Dimensions?: number;
  readonly DistanceFunction?: VectorDistanceFunction;
};

export const VectorIndexInfo = Schema.Struct({
  IndexName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9_.-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9_.-]+$",
        }),
      ),
  ),
  VectorAttribute: Schema.optionalKey(VectorAttributeDefinition),
  SearchSchema: Schema.optionalKey(
    Schema.Array(SearchSchemaElement).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  Projection: Schema.optionalKey(Projection),
  Dimensions: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
  ),
  DistanceFunction: Schema.optionalKey(VectorDistanceFunction),
}).annotate({ identifier: "VectorIndexInfo" });

export type SourceTableFeatureDetails = {
  readonly LocalSecondaryIndexes?: globalThis.ReadonlyArray<LocalSecondaryIndexInfo>;
  readonly GlobalSecondaryIndexes?: globalThis.ReadonlyArray<GlobalSecondaryIndexInfo>;
  readonly StreamDescription?: StreamSpecification;
  readonly TimeToLiveDescription?: TimeToLiveDescription;
  readonly SSEDescription?: SSEDescription;
  readonly VectorIndexes?: globalThis.ReadonlyArray<VectorIndexInfo>;
};

export const SourceTableFeatureDetails = Schema.Struct({
  LocalSecondaryIndexes: Schema.optionalKey(
    Schema.Array(LocalSecondaryIndexInfo),
  ),
  GlobalSecondaryIndexes: Schema.optionalKey(
    Schema.Array(GlobalSecondaryIndexInfo),
  ),
  StreamDescription: Schema.optionalKey(StreamSpecification),
  TimeToLiveDescription: Schema.optionalKey(TimeToLiveDescription),
  SSEDescription: Schema.optionalKey(SSEDescription),
  VectorIndexes: Schema.optionalKey(Schema.Array(VectorIndexInfo)),
}).annotate({ identifier: "SourceTableFeatureDetails" });

export type BackupDescription = {
  readonly BackupDetails?: BackupDetails;
  readonly SourceTableDetails?: SourceTableDetails;
  readonly SourceTableFeatureDetails?: SourceTableFeatureDetails;
};

export const BackupDescription = Schema.Struct({
  BackupDetails: Schema.optionalKey(BackupDetails),
  SourceTableDetails: Schema.optionalKey(SourceTableDetails),
  SourceTableFeatureDetails: Schema.optionalKey(SourceTableFeatureDetails),
}).annotate({ identifier: "BackupDescription" });

export type ComparisonOperator =
  | "EQ"
  | "NE"
  | "IN"
  | "LE"
  | "LT"
  | "GE"
  | "GT"
  | "BETWEEN"
  | "NOT_NULL"
  | "NULL"
  | "CONTAINS"
  | "NOT_CONTAINS"
  | "BEGINS_WITH";

export const ComparisonOperator = Schema.Literals([
  "EQ",
  "NE",
  "IN",
  "LE",
  "LT",
  "GE",
  "GT",
  "BETWEEN",
  "NOT_NULL",
  "NULL",
  "CONTAINS",
  "NOT_CONTAINS",
  "BEGINS_WITH",
]).annotate({ identifier: "ComparisonOperator" });

export type ExpectedAttributeValue = {
  readonly Value?: AttributeValue;
  readonly Exists?: boolean;
  readonly ComparisonOperator?: ComparisonOperator;
  readonly AttributeValueList?: globalThis.ReadonlyArray<AttributeValue>;
};

export const ExpectedAttributeValue = Schema.Struct({
  Value: Schema.optionalKey(AttributeValue),
  Exists: Schema.optionalKey(Schema.Boolean),
  ComparisonOperator: Schema.optionalKey(ComparisonOperator),
  AttributeValueList: Schema.optionalKey(Schema.Array(AttributeValue)),
}).annotate({ identifier: "ExpectedAttributeValue" });

export type ExpectedAttributeMap = {
  readonly [x: string]: ExpectedAttributeValue;
};

export const ExpectedAttributeMap = Schema.Record(
  Schema.String,
  ExpectedAttributeValue,
).check(
  Schema.isPropertyNames(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(65535).annotate({
        expected: "a string with at most 65535 code points",
      }),
    ),
  ).annotate({
    expected: "an object with property names matching the schema",
    identifier: "ExpectedAttributeMap",
  }),
);

export type ConditionalOperator = "AND" | "OR";

export const ConditionalOperator = Schema.Literals(["AND", "OR"]).annotate({
  identifier: "ConditionalOperator",
});

export type ReturnValue =
  | "NONE"
  | "ALL_OLD"
  | "UPDATED_OLD"
  | "ALL_NEW"
  | "UPDATED_NEW";

export const ReturnValue = Schema.Literals([
  "NONE",
  "ALL_OLD",
  "UPDATED_OLD",
  "ALL_NEW",
  "UPDATED_NEW",
]).annotate({ identifier: "ReturnValue" });

export type ExpressionAttributeValueMap = {
  readonly [x: string]: AttributeValue;
};

export const ExpressionAttributeValueMap = Schema.Record(
  Schema.String,
  AttributeValue,
).check(
  Schema.isPropertyNames(Schema.String).annotate({
    expected: "an object with property names matching the schema",
    identifier: "ExpressionAttributeValueMap",
  }),
);

export type ContinuousBackupsStatus = "ENABLED" | "DISABLED";

export const ContinuousBackupsStatus = Schema.Literals([
  "ENABLED",
  "DISABLED",
]).annotate({ identifier: "ContinuousBackupsStatus" });

export type PointInTimeRecoveryStatus = "ENABLED" | "DISABLED";

export const PointInTimeRecoveryStatus = Schema.Literals([
  "ENABLED",
  "DISABLED",
]).annotate({ identifier: "PointInTimeRecoveryStatus" });

export type PointInTimeRecoveryDescription = {
  readonly PointInTimeRecoveryStatus?: PointInTimeRecoveryStatus;
  readonly RecoveryPeriodInDays?: number;
  readonly EarliestRestorableDateTime?: number;
  readonly LatestRestorableDateTime?: number;
};

export const PointInTimeRecoveryDescription = Schema.Struct({
  PointInTimeRecoveryStatus: Schema.optionalKey(PointInTimeRecoveryStatus),
  RecoveryPeriodInDays: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(35).annotate({
          expected: "a value less than or equal to 35",
        }),
      ),
  ),
  EarliestRestorableDateTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  LatestRestorableDateTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "PointInTimeRecoveryDescription" });

export type ContinuousBackupsDescription = {
  readonly ContinuousBackupsStatus: ContinuousBackupsStatus;
  readonly PointInTimeRecoveryDescription?: PointInTimeRecoveryDescription;
};

export const ContinuousBackupsDescription = Schema.Struct({
  ContinuousBackupsStatus: ContinuousBackupsStatus,
  PointInTimeRecoveryDescription: Schema.optionalKey(
    PointInTimeRecoveryDescription,
  ),
}).annotate({ identifier: "ContinuousBackupsDescription" });

export type ContributorInsightsStatus =
  | "ENABLING"
  | "ENABLED"
  | "DISABLING"
  | "DISABLED"
  | "FAILED";

export const ContributorInsightsStatus = Schema.Literals([
  "ENABLING",
  "ENABLED",
  "DISABLING",
  "DISABLED",
  "FAILED",
]).annotate({ identifier: "ContributorInsightsStatus" });

export type FailureException = {
  readonly ExceptionName?: string;
  readonly ExceptionDescription?: string;
};

export const FailureException = Schema.Struct({
  ExceptionName: Schema.optionalKey(Schema.String),
  ExceptionDescription: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "FailureException" });

export type ContributorInsightsMode =
  | "ACCESSED_AND_THROTTLED_KEYS"
  | "THROTTLED_KEYS";

export const ContributorInsightsMode = Schema.Literals([
  "ACCESSED_AND_THROTTLED_KEYS",
  "THROTTLED_KEYS",
]).annotate({ identifier: "ContributorInsightsMode" });

export type Endpoint = {
  readonly Address: string;
  readonly CachePeriodInMinutes: number;
};

export const Endpoint = Schema.Struct({
  Address: Schema.String,
  CachePeriodInMinutes: Schema.Number.annotate({
    default: 0,
    format: "int64",
  }).check(Schema.isInt().annotate({ expected: "an integer" })),
}).annotate({ identifier: "Endpoint" });

export type ExportStatus = "IN_PROGRESS" | "COMPLETED" | "FAILED";

export const ExportStatus = Schema.Literals([
  "IN_PROGRESS",
  "COMPLETED",
  "FAILED",
]).annotate({ identifier: "ExportStatus" });

export type S3SseAlgorithm = "AES256" | "KMS";

export const S3SseAlgorithm = Schema.Literals(["AES256", "KMS"]).annotate({
  identifier: "S3SseAlgorithm",
});

export type ExportFormat = "DYNAMODB_JSON" | "ION";

export const ExportFormat = Schema.Literals(["DYNAMODB_JSON", "ION"]).annotate({
  identifier: "ExportFormat",
});

export type ExportType = "FULL_EXPORT" | "INCREMENTAL_EXPORT";

export const ExportType = Schema.Literals([
  "FULL_EXPORT",
  "INCREMENTAL_EXPORT",
]).annotate({ identifier: "ExportType" });

export type ExportViewType = "NEW_IMAGE" | "NEW_AND_OLD_IMAGES";

export const ExportViewType = Schema.Literals([
  "NEW_IMAGE",
  "NEW_AND_OLD_IMAGES",
]).annotate({ identifier: "ExportViewType" });

export type IncrementalExportSpecification = {
  readonly ExportFromTime?: number;
  readonly ExportToTime?: number;
  readonly ExportViewType?: ExportViewType;
};

export const IncrementalExportSpecification = Schema.Struct({
  ExportFromTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  ExportToTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  ExportViewType: Schema.optionalKey(ExportViewType),
}).annotate({ identifier: "IncrementalExportSpecification" });

export type FilterSpecification = {
  readonly FilterExpression?: string;
  readonly ProjectionExpression?: string;
  readonly KeyConditionExpression?: string;
  readonly ExpressionAttributeNames?: ExpressionAttributeNameMap;
  readonly ExpressionAttributeValues?: ExpressionAttributeValueMap;
};

export const FilterSpecification = Schema.Struct({
  FilterExpression: Schema.optionalKey(Schema.String),
  ProjectionExpression: Schema.optionalKey(Schema.String),
  KeyConditionExpression: Schema.optionalKey(Schema.String),
  ExpressionAttributeNames: Schema.optionalKey(ExpressionAttributeNameMap),
  ExpressionAttributeValues: Schema.optionalKey(ExpressionAttributeValueMap),
}).annotate({ identifier: "FilterSpecification" });

export type ExportDescription = {
  readonly ExportArn?: string;
  readonly ExportStatus?: ExportStatus;
  readonly StartTime?: number;
  readonly EndTime?: number;
  readonly ExportManifest?: string;
  readonly TableArn?: string;
  readonly TableId?: string;
  readonly ExportTime?: number;
  readonly ClientToken?: string;
  readonly S3Bucket?: string;
  readonly S3BucketOwner?: string;
  readonly S3Prefix?: string;
  readonly S3SseAlgorithm?: S3SseAlgorithm;
  readonly S3SseKmsKeyId?: string;
  readonly FailureCode?: string;
  readonly FailureMessage?: string;
  readonly ExportFormat?: ExportFormat;
  readonly BilledSizeBytes?: number;
  readonly ItemCount?: number;
  readonly ExportType?: ExportType;
  readonly IncrementalExportSpecification?: IncrementalExportSpecification;
  readonly FilterSpecification?: FilterSpecification;
};

export const ExportDescription = Schema.Struct({
  ExportArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(37).annotate({
        expected: "a string with at least 37 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  ExportStatus: Schema.optionalKey(ExportStatus),
  StartTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  EndTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  ExportManifest: Schema.optionalKey(Schema.String),
  TableArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  TableId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
      }),
    ),
  ),
  ExportTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  ClientToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[^\\$]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[^\\$]+$",
      }),
    ),
  ),
  S3Bucket: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-z0-9A-Z]+[\\.\\-\\w]*[a-z0-9A-Z]+$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^[a-z0-9A-Z]+[\\.\\-\\w]*[a-z0-9A-Z]+$",
        }),
      ),
  ),
  S3BucketOwner: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9]{12}$",
      }),
    ),
  ),
  S3Prefix: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  S3SseAlgorithm: Schema.optionalKey(S3SseAlgorithm),
  S3SseKmsKeyId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
  FailureCode: Schema.optionalKey(Schema.String),
  FailureMessage: Schema.optionalKey(Schema.String),
  ExportFormat: Schema.optionalKey(ExportFormat),
  BilledSizeBytes: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  ItemCount: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  ExportType: Schema.optionalKey(ExportType),
  IncrementalExportSpecification: Schema.optionalKey(
    IncrementalExportSpecification,
  ),
  FilterSpecification: Schema.optionalKey(FilterSpecification),
}).annotate({ identifier: "ExportDescription" });

export type AutoScalingTargetTrackingScalingPolicyConfigurationDescription = {
  readonly DisableScaleIn?: boolean;
  readonly ScaleInCooldown?: number;
  readonly ScaleOutCooldown?: number;
  readonly TargetValue: number;
};

export const AutoScalingTargetTrackingScalingPolicyConfigurationDescription =
  Schema.Struct({
    DisableScaleIn: Schema.optionalKey(Schema.Boolean),
    ScaleInCooldown: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    ScaleOutCooldown: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    TargetValue: Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  }).annotate({
    identifier:
      "AutoScalingTargetTrackingScalingPolicyConfigurationDescription",
  });

export type AutoScalingPolicyDescription = {
  readonly PolicyName?: string;
  readonly TargetTrackingScalingPolicyConfiguration?: AutoScalingTargetTrackingScalingPolicyConfigurationDescription;
};

export const AutoScalingPolicyDescription = Schema.Struct({
  PolicyName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[ -~]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[ -~]+$",
        }),
      ),
  ),
  TargetTrackingScalingPolicyConfiguration: Schema.optionalKey(
    AutoScalingTargetTrackingScalingPolicyConfigurationDescription,
  ),
}).annotate({ identifier: "AutoScalingPolicyDescription" });

export type AutoScalingSettingsDescription = {
  readonly MinimumUnits?: number;
  readonly MaximumUnits?: number;
  readonly AutoScalingDisabled?: boolean;
  readonly AutoScalingRoleArn?: string;
  readonly ScalingPolicies?: globalThis.ReadonlyArray<AutoScalingPolicyDescription>;
};

export const AutoScalingSettingsDescription = Schema.Struct({
  MinimumUnits: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
  ),
  MaximumUnits: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
  ),
  AutoScalingDisabled: Schema.optionalKey(Schema.Boolean),
  AutoScalingRoleArn: Schema.optionalKey(Schema.String),
  ScalingPolicies: Schema.optionalKey(
    Schema.Array(AutoScalingPolicyDescription),
  ),
}).annotate({ identifier: "AutoScalingSettingsDescription" });

export type ReplicaGlobalSecondaryIndexSettingsDescription = {
  readonly IndexName: string;
  readonly IndexStatus?: IndexStatus;
  readonly ProvisionedReadCapacityUnits?: number;
  readonly ProvisionedReadCapacityAutoScalingSettings?: AutoScalingSettingsDescription;
  readonly ProvisionedWriteCapacityUnits?: number;
  readonly ProvisionedWriteCapacityAutoScalingSettings?: AutoScalingSettingsDescription;
};

export const ReplicaGlobalSecondaryIndexSettingsDescription = Schema.Struct({
  IndexName: Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9_.-]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9_.-]+$",
      }),
    ),
  IndexStatus: Schema.optionalKey(IndexStatus),
  ProvisionedReadCapacityUnits: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
  ),
  ProvisionedReadCapacityAutoScalingSettings: Schema.optionalKey(
    AutoScalingSettingsDescription,
  ),
  ProvisionedWriteCapacityUnits: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
  ),
  ProvisionedWriteCapacityAutoScalingSettings: Schema.optionalKey(
    AutoScalingSettingsDescription,
  ),
}).annotate({ identifier: "ReplicaGlobalSecondaryIndexSettingsDescription" });

export type ReplicaSettingsDescription = {
  readonly RegionName: string;
  readonly ReplicaStatus?: ReplicaStatus;
  readonly ReplicaBillingModeSummary?: BillingModeSummary;
  readonly ReplicaProvisionedReadCapacityUnits?: number;
  readonly ReplicaProvisionedReadCapacityAutoScalingSettings?: AutoScalingSettingsDescription;
  readonly ReplicaProvisionedWriteCapacityUnits?: number;
  readonly ReplicaProvisionedWriteCapacityAutoScalingSettings?: AutoScalingSettingsDescription;
  readonly ReplicaGlobalSecondaryIndexSettings?: globalThis.ReadonlyArray<ReplicaGlobalSecondaryIndexSettingsDescription>;
  readonly ReplicaTableClassSummary?: TableClassSummary;
};

export const ReplicaSettingsDescription = Schema.Struct({
  RegionName: Schema.String,
  ReplicaStatus: Schema.optionalKey(ReplicaStatus),
  ReplicaBillingModeSummary: Schema.optionalKey(BillingModeSummary),
  ReplicaProvisionedReadCapacityUnits: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  ReplicaProvisionedReadCapacityAutoScalingSettings: Schema.optionalKey(
    AutoScalingSettingsDescription,
  ),
  ReplicaProvisionedWriteCapacityUnits: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  ReplicaProvisionedWriteCapacityAutoScalingSettings: Schema.optionalKey(
    AutoScalingSettingsDescription,
  ),
  ReplicaGlobalSecondaryIndexSettings: Schema.optionalKey(
    Schema.Array(ReplicaGlobalSecondaryIndexSettingsDescription),
  ),
  ReplicaTableClassSummary: Schema.optionalKey(TableClassSummary),
}).annotate({ identifier: "ReplicaSettingsDescription" });

export type ImportStatus =
  | "IN_PROGRESS"
  | "COMPLETED"
  | "CANCELLING"
  | "CANCELLED"
  | "FAILED";

export const ImportStatus = Schema.Literals([
  "IN_PROGRESS",
  "COMPLETED",
  "CANCELLING",
  "CANCELLED",
  "FAILED",
]).annotate({ identifier: "ImportStatus" });

export type S3BucketSource = {
  readonly S3BucketOwner?: string;
  readonly S3Bucket: string;
  readonly S3KeyPrefix?: string;
};

export const S3BucketSource = Schema.Struct({
  S3BucketOwner: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9]{12}$",
      }),
    ),
  ),
  S3Bucket: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-z0-9A-Z]+[\\.\\-\\w]*[a-z0-9A-Z]+$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^[a-z0-9A-Z]+[\\.\\-\\w]*[a-z0-9A-Z]+$",
      }),
    ),
  S3KeyPrefix: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
}).annotate({ identifier: "S3BucketSource" });

export type InputFormat = "DYNAMODB_JSON" | "ION" | "CSV";

export const InputFormat = Schema.Literals([
  "DYNAMODB_JSON",
  "ION",
  "CSV",
]).annotate({ identifier: "InputFormat" });

export type CsvOptions = {
  readonly Delimiter?: string;
  readonly HeaderList?: globalThis.ReadonlyArray<string>;
};

export const CsvOptions = Schema.Struct({
  Delimiter: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1).annotate({
          expected: "a string with at most 1 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[,;:|\\t ]$", "u")).annotate({
          expected: "a string matching the RegExp ^[,;:|\\t ]$",
        }),
      ),
  ),
  HeaderList: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(65536).annotate({
            expected: "a string with at most 65536 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\x20-\\x21\\x23-\\x2B\\x2D-\\x7E]*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\x20-\\x21\\x23-\\x2B\\x2D-\\x7E]*$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(255).annotate({
          expected: "a value with a length of at most 255",
        }),
      ),
  ),
}).annotate({ identifier: "CsvOptions" });

export type InputFormatOptions = { readonly Csv?: CsvOptions };

export const InputFormatOptions = Schema.Struct({
  Csv: Schema.optionalKey(CsvOptions),
}).annotate({ identifier: "InputFormatOptions" });

export type InputCompressionType = "GZIP" | "ZSTD" | "NONE";

export const InputCompressionType = Schema.Literals([
  "GZIP",
  "ZSTD",
  "NONE",
]).annotate({ identifier: "InputCompressionType" });

export type TableCreationParameters = {
  readonly TableName: string;
  readonly AttributeDefinitions: globalThis.ReadonlyArray<AttributeDefinition>;
  readonly KeySchema: globalThis.ReadonlyArray<KeySchemaElement>;
  readonly BillingMode?: BillingMode;
  readonly ProvisionedThroughput?: ProvisionedThroughput;
  readonly OnDemandThroughput?: OnDemandThroughput;
  readonly SSESpecification?: SSESpecification;
  readonly GlobalSecondaryIndexes?: globalThis.ReadonlyArray<GlobalSecondaryIndex>;
  readonly VectorIndexes?: globalThis.ReadonlyArray<VectorIndex>;
};

export const TableCreationParameters = Schema.Struct({
  TableName: Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9_.-]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9_.-]+$",
      }),
    ),
  AttributeDefinitions: Schema.Array(AttributeDefinition),
  KeySchema: Schema.Array(KeySchemaElement).check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
  BillingMode: Schema.optionalKey(BillingMode),
  ProvisionedThroughput: Schema.optionalKey(ProvisionedThroughput),
  OnDemandThroughput: Schema.optionalKey(OnDemandThroughput),
  SSESpecification: Schema.optionalKey(SSESpecification),
  GlobalSecondaryIndexes: Schema.optionalKey(
    Schema.Array(GlobalSecondaryIndex),
  ),
  VectorIndexes: Schema.optionalKey(Schema.Array(VectorIndex)),
}).annotate({ identifier: "TableCreationParameters" });

export type ImportTableDescription = {
  readonly ImportArn?: string;
  readonly ImportStatus?: ImportStatus;
  readonly TableArn?: string;
  readonly TableId?: string;
  readonly ClientToken?: string;
  readonly S3BucketSource?: S3BucketSource;
  readonly ErrorCount?: number;
  readonly CloudWatchLogGroupArn?: string;
  readonly InputFormat?: InputFormat;
  readonly InputFormatOptions?: InputFormatOptions;
  readonly InputCompressionType?: InputCompressionType;
  readonly TableCreationParameters?: TableCreationParameters;
  readonly StartTime?: number;
  readonly EndTime?: number;
  readonly ProcessedSizeBytes?: number;
  readonly ProcessedItemCount?: number;
  readonly ImportedItemCount?: number;
  readonly FailureCode?: string;
  readonly FailureMessage?: string;
};

export const ImportTableDescription = Schema.Struct({
  ImportArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(37).annotate({
        expected: "a string with at least 37 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  ImportStatus: Schema.optionalKey(ImportStatus),
  TableArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  TableId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
      }),
    ),
  ),
  ClientToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[^\\$]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[^\\$]+$",
      }),
    ),
  ),
  S3BucketSource: Schema.optionalKey(S3BucketSource),
  ErrorCount: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  CloudWatchLogGroupArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  InputFormat: Schema.optionalKey(InputFormat),
  InputFormatOptions: Schema.optionalKey(InputFormatOptions),
  InputCompressionType: Schema.optionalKey(InputCompressionType),
  TableCreationParameters: Schema.optionalKey(TableCreationParameters),
  StartTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  EndTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  ProcessedSizeBytes: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  ProcessedItemCount: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  ImportedItemCount: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  FailureCode: Schema.optionalKey(Schema.String),
  FailureMessage: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "ImportTableDescription" });

export type DestinationStatus =
  | "ENABLING"
  | "ACTIVE"
  | "DISABLING"
  | "DISABLED"
  | "ENABLE_FAILED"
  | "UPDATING";

export const DestinationStatus = Schema.Literals([
  "ENABLING",
  "ACTIVE",
  "DISABLING",
  "DISABLED",
  "ENABLE_FAILED",
  "UPDATING",
]).annotate({ identifier: "DestinationStatus" });

export type ApproximateCreationDateTimePrecision =
  | "MILLISECOND"
  | "MICROSECOND";

export const ApproximateCreationDateTimePrecision = Schema.Literals([
  "MILLISECOND",
  "MICROSECOND",
]).annotate({ identifier: "ApproximateCreationDateTimePrecision" });

export type KinesisDataStreamDestination = {
  readonly StreamArn?: string;
  readonly DestinationStatus?: DestinationStatus;
  readonly DestinationStatusDescription?: string;
  readonly ApproximateCreationDateTimePrecision?: ApproximateCreationDateTimePrecision;
};

export const KinesisDataStreamDestination = Schema.Struct({
  StreamArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(37).annotate({
        expected: "a string with at least 37 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  DestinationStatus: Schema.optionalKey(DestinationStatus),
  DestinationStatusDescription: Schema.optionalKey(Schema.String),
  ApproximateCreationDateTimePrecision: Schema.optionalKey(
    ApproximateCreationDateTimePrecision,
  ),
}).annotate({ identifier: "KinesisDataStreamDestination" });

export type ReplicaGlobalSecondaryIndexAutoScalingDescription = {
  readonly IndexName?: string;
  readonly IndexStatus?: IndexStatus;
  readonly ProvisionedReadCapacityAutoScalingSettings?: AutoScalingSettingsDescription;
  readonly ProvisionedWriteCapacityAutoScalingSettings?: AutoScalingSettingsDescription;
};

export const ReplicaGlobalSecondaryIndexAutoScalingDescription = Schema.Struct({
  IndexName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9_.-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9_.-]+$",
        }),
      ),
  ),
  IndexStatus: Schema.optionalKey(IndexStatus),
  ProvisionedReadCapacityAutoScalingSettings: Schema.optionalKey(
    AutoScalingSettingsDescription,
  ),
  ProvisionedWriteCapacityAutoScalingSettings: Schema.optionalKey(
    AutoScalingSettingsDescription,
  ),
}).annotate({
  identifier: "ReplicaGlobalSecondaryIndexAutoScalingDescription",
});

export type ReplicaAutoScalingDescription = {
  readonly RegionName?: string;
  readonly GlobalSecondaryIndexes?: globalThis.ReadonlyArray<ReplicaGlobalSecondaryIndexAutoScalingDescription>;
  readonly ReplicaProvisionedReadCapacityAutoScalingSettings?: AutoScalingSettingsDescription;
  readonly ReplicaProvisionedWriteCapacityAutoScalingSettings?: AutoScalingSettingsDescription;
  readonly ReplicaStatus?: ReplicaStatus;
};

export const ReplicaAutoScalingDescription = Schema.Struct({
  RegionName: Schema.optionalKey(Schema.String),
  GlobalSecondaryIndexes: Schema.optionalKey(
    Schema.Array(ReplicaGlobalSecondaryIndexAutoScalingDescription),
  ),
  ReplicaProvisionedReadCapacityAutoScalingSettings: Schema.optionalKey(
    AutoScalingSettingsDescription,
  ),
  ReplicaProvisionedWriteCapacityAutoScalingSettings: Schema.optionalKey(
    AutoScalingSettingsDescription,
  ),
  ReplicaStatus: Schema.optionalKey(ReplicaStatus),
}).annotate({ identifier: "ReplicaAutoScalingDescription" });

export type TableAutoScalingDescription = {
  readonly TableName?: string;
  readonly TableStatus?: TableStatus;
  readonly Replicas?: globalThis.ReadonlyArray<ReplicaAutoScalingDescription>;
};

export const TableAutoScalingDescription = Schema.Struct({
  TableName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9_.-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9_.-]+$",
        }),
      ),
  ),
  TableStatus: Schema.optionalKey(TableStatus),
  Replicas: Schema.optionalKey(Schema.Array(ReplicaAutoScalingDescription)),
}).annotate({ identifier: "TableAutoScalingDescription" });

export type EnableKinesisStreamingConfiguration = {
  readonly ApproximateCreationDateTimePrecision?: ApproximateCreationDateTimePrecision;
};

export const EnableKinesisStreamingConfiguration = Schema.Struct({
  ApproximateCreationDateTimePrecision: Schema.optionalKey(
    ApproximateCreationDateTimePrecision,
  ),
}).annotate({ identifier: "EnableKinesisStreamingConfiguration" });

export type ParameterizedStatement = {
  readonly Statement: string;
  readonly Parameters?: globalThis.ReadonlyArray<AttributeValue>;
  readonly ReturnValuesOnConditionCheckFailure?: ReturnValuesOnConditionCheckFailure;
};

export const ParameterizedStatement = Schema.Struct({
  Statement: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(8192).annotate({
      expected: "a string with at most 8192 code points",
    }),
  ),
  Parameters: Schema.optionalKey(
    Schema.Array(AttributeValue).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  ReturnValuesOnConditionCheckFailure: Schema.optionalKey(
    ReturnValuesOnConditionCheckFailure,
  ),
}).annotate({ identifier: "ParameterizedStatement" });

export type ItemResponse = { readonly Item?: AttributeMap };

export const ItemResponse = Schema.Struct({
  Item: Schema.optionalKey(AttributeMap),
}).annotate({ identifier: "ItemResponse" });

export type CancellationReason = {
  readonly Item?: AttributeMap;
  readonly Code?: string;
  readonly Message?: string;
};

export const CancellationReason = Schema.Struct({
  Item: Schema.optionalKey(AttributeMap),
  Code: Schema.optionalKey(Schema.String),
  Message: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "CancellationReason" });

export type BackupTypeFilter = "USER" | "SYSTEM" | "AWS_BACKUP" | "ALL";

export const BackupTypeFilter = Schema.Literals([
  "USER",
  "SYSTEM",
  "AWS_BACKUP",
  "ALL",
]).annotate({ identifier: "BackupTypeFilter" });

export type BackupSummary = {
  readonly TableName?: string;
  readonly TableId?: string;
  readonly TableArn?: string;
  readonly BackupArn?: string;
  readonly BackupName?: string;
  readonly BackupCreationDateTime?: number;
  readonly BackupExpiryDateTime?: number;
  readonly BackupStatus?: BackupStatus;
  readonly BackupType?: BackupType;
  readonly BackupSizeBytes?: number;
};

export const BackupSummary = Schema.Struct({
  TableName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9_.-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9_.-]+$",
        }),
      ),
  ),
  TableId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
      }),
    ),
  ),
  TableArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  BackupArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(37).annotate({
        expected: "a string with at least 37 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  BackupName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9_.-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9_.-]+$",
        }),
      ),
  ),
  BackupCreationDateTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  BackupExpiryDateTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  BackupStatus: Schema.optionalKey(BackupStatus),
  BackupType: Schema.optionalKey(BackupType),
  BackupSizeBytes: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
}).annotate({ identifier: "BackupSummary" });

export type ContributorInsightsSummary = {
  readonly TableName?: string;
  readonly IndexName?: string;
  readonly ContributorInsightsStatus?: ContributorInsightsStatus;
  readonly ContributorInsightsMode?: ContributorInsightsMode;
};

export const ContributorInsightsSummary = Schema.Struct({
  TableName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9_.-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9_.-]+$",
        }),
      ),
  ),
  IndexName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9_.-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9_.-]+$",
        }),
      ),
  ),
  ContributorInsightsStatus: Schema.optionalKey(ContributorInsightsStatus),
  ContributorInsightsMode: Schema.optionalKey(ContributorInsightsMode),
}).annotate({ identifier: "ContributorInsightsSummary" });

export type ExportSummary = {
  readonly ExportArn?: string;
  readonly ExportStatus?: ExportStatus;
  readonly ExportType?: ExportType;
};

export const ExportSummary = Schema.Struct({
  ExportArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(37).annotate({
        expected: "a string with at least 37 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  ExportStatus: Schema.optionalKey(ExportStatus),
  ExportType: Schema.optionalKey(ExportType),
}).annotate({ identifier: "ExportSummary" });

export type GlobalTable = {
  readonly GlobalTableName?: string;
  readonly ReplicationGroup?: globalThis.ReadonlyArray<Replica>;
};

export const GlobalTable = Schema.Struct({
  GlobalTableName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9_.-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9_.-]+$",
        }),
      ),
  ),
  ReplicationGroup: Schema.optionalKey(Schema.Array(Replica)),
}).annotate({ identifier: "GlobalTable" });

export type ImportSummary = {
  readonly ImportArn?: string;
  readonly ImportStatus?: ImportStatus;
  readonly TableArn?: string;
  readonly S3BucketSource?: S3BucketSource;
  readonly CloudWatchLogGroupArn?: string;
  readonly InputFormat?: InputFormat;
  readonly StartTime?: number;
  readonly EndTime?: number;
};

export const ImportSummary = Schema.Struct({
  ImportArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(37).annotate({
        expected: "a string with at least 37 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  ImportStatus: Schema.optionalKey(ImportStatus),
  TableArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  S3BucketSource: Schema.optionalKey(S3BucketSource),
  CloudWatchLogGroupArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  InputFormat: Schema.optionalKey(InputFormat),
  StartTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  EndTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "ImportSummary" });

export type Select =
  | "ALL_ATTRIBUTES"
  | "ALL_PROJECTED_ATTRIBUTES"
  | "SPECIFIC_ATTRIBUTES"
  | "COUNT";

export const Select = Schema.Literals([
  "ALL_ATTRIBUTES",
  "ALL_PROJECTED_ATTRIBUTES",
  "SPECIFIC_ATTRIBUTES",
  "COUNT",
]).annotate({ identifier: "Select" });

export type Condition = {
  readonly AttributeValueList?: globalThis.ReadonlyArray<AttributeValue>;
  readonly ComparisonOperator: ComparisonOperator;
};

export const Condition = Schema.Struct({
  AttributeValueList: Schema.optionalKey(Schema.Array(AttributeValue)),
  ComparisonOperator: ComparisonOperator,
}).annotate({ identifier: "Condition" });

export type KeyConditions = { readonly [x: string]: Condition };

export const KeyConditions = Schema.Record(Schema.String, Condition).check(
  Schema.isPropertyNames(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(65535).annotate({
        expected: "a string with at most 65535 code points",
      }),
    ),
  ).annotate({
    expected: "an object with property names matching the schema",
    identifier: "KeyConditions",
  }),
);

export type FilterConditionMap = { readonly [x: string]: Condition };

export const FilterConditionMap = Schema.Record(Schema.String, Condition).check(
  Schema.isPropertyNames(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(65535).annotate({
        expected: "a string with at most 65535 code points",
      }),
    ),
  ).annotate({
    expected: "an object with property names matching the schema",
    identifier: "FilterConditionMap",
  }),
);

export type SearchResultItem = {
  readonly Item?: AttributeMap;
  readonly Score?: number;
};

export const SearchResultItem = Schema.Struct({
  Item: Schema.optionalKey(AttributeMap),
  Score: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "SearchResultItem" });

export type Get = {
  readonly Key: Key;
  readonly TableName: string;
  readonly ProjectionExpression?: string;
  readonly ExpressionAttributeNames?: ExpressionAttributeNameMap;
};

export const Get = Schema.Struct({
  Key: Key,
  TableName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
  ),
  ProjectionExpression: Schema.optionalKey(Schema.String),
  ExpressionAttributeNames: Schema.optionalKey(ExpressionAttributeNameMap),
}).annotate({ identifier: "Get" });

export type TransactGetItem = { readonly Get: Get };

export const TransactGetItem = Schema.Struct({ Get: Get }).annotate({
  identifier: "TransactGetItem",
});

export type ConditionCheck = {
  readonly Key: Key;
  readonly TableName: string;
  readonly ConditionExpression: string;
  readonly ExpressionAttributeNames?: ExpressionAttributeNameMap;
  readonly ExpressionAttributeValues?: ExpressionAttributeValueMap;
  readonly ReturnValuesOnConditionCheckFailure?: ReturnValuesOnConditionCheckFailure;
};

export const ConditionCheck = Schema.Struct({
  Key: Key,
  TableName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
  ),
  ConditionExpression: Schema.String,
  ExpressionAttributeNames: Schema.optionalKey(ExpressionAttributeNameMap),
  ExpressionAttributeValues: Schema.optionalKey(ExpressionAttributeValueMap),
  ReturnValuesOnConditionCheckFailure: Schema.optionalKey(
    ReturnValuesOnConditionCheckFailure,
  ),
}).annotate({ identifier: "ConditionCheck" });

export type Put = {
  readonly Item: PutItemInputAttributeMap;
  readonly TableName: string;
  readonly ConditionExpression?: string;
  readonly ExpressionAttributeNames?: ExpressionAttributeNameMap;
  readonly ExpressionAttributeValues?: ExpressionAttributeValueMap;
  readonly ReturnValuesOnConditionCheckFailure?: ReturnValuesOnConditionCheckFailure;
};

export const Put = Schema.Struct({
  Item: PutItemInputAttributeMap,
  TableName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
  ),
  ConditionExpression: Schema.optionalKey(Schema.String),
  ExpressionAttributeNames: Schema.optionalKey(ExpressionAttributeNameMap),
  ExpressionAttributeValues: Schema.optionalKey(ExpressionAttributeValueMap),
  ReturnValuesOnConditionCheckFailure: Schema.optionalKey(
    ReturnValuesOnConditionCheckFailure,
  ),
}).annotate({ identifier: "Put" });

export type Delete = {
  readonly Key: Key;
  readonly TableName: string;
  readonly ConditionExpression?: string;
  readonly ExpressionAttributeNames?: ExpressionAttributeNameMap;
  readonly ExpressionAttributeValues?: ExpressionAttributeValueMap;
  readonly ReturnValuesOnConditionCheckFailure?: ReturnValuesOnConditionCheckFailure;
};

export const Delete = Schema.Struct({
  Key: Key,
  TableName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
  ),
  ConditionExpression: Schema.optionalKey(Schema.String),
  ExpressionAttributeNames: Schema.optionalKey(ExpressionAttributeNameMap),
  ExpressionAttributeValues: Schema.optionalKey(ExpressionAttributeValueMap),
  ReturnValuesOnConditionCheckFailure: Schema.optionalKey(
    ReturnValuesOnConditionCheckFailure,
  ),
}).annotate({ identifier: "Delete" });

export type Update = {
  readonly Key: Key;
  readonly UpdateExpression: string;
  readonly TableName: string;
  readonly ConditionExpression?: string;
  readonly ExpressionAttributeNames?: ExpressionAttributeNameMap;
  readonly ExpressionAttributeValues?: ExpressionAttributeValueMap;
  readonly ReturnValuesOnConditionCheckFailure?: ReturnValuesOnConditionCheckFailure;
};

export const Update = Schema.Struct({
  Key: Key,
  UpdateExpression: Schema.String,
  TableName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
  ),
  ConditionExpression: Schema.optionalKey(Schema.String),
  ExpressionAttributeNames: Schema.optionalKey(ExpressionAttributeNameMap),
  ExpressionAttributeValues: Schema.optionalKey(ExpressionAttributeValueMap),
  ReturnValuesOnConditionCheckFailure: Schema.optionalKey(
    ReturnValuesOnConditionCheckFailure,
  ),
}).annotate({ identifier: "Update" });

export type TransactWriteItem = {
  readonly ConditionCheck?: ConditionCheck;
  readonly Put?: Put;
  readonly Delete?: Delete;
  readonly Update?: Update;
};

export const TransactWriteItem = Schema.Struct({
  ConditionCheck: Schema.optionalKey(ConditionCheck),
  Put: Schema.optionalKey(Put),
  Delete: Schema.optionalKey(Delete),
  Update: Schema.optionalKey(Update),
}).annotate({ identifier: "TransactWriteItem" });

export type PointInTimeRecoverySpecification = {
  readonly PointInTimeRecoveryEnabled: boolean;
  readonly RecoveryPeriodInDays?: number;
};

export const PointInTimeRecoverySpecification = Schema.Struct({
  PointInTimeRecoveryEnabled: Schema.Boolean,
  RecoveryPeriodInDays: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(35).annotate({
          expected: "a value less than or equal to 35",
        }),
      ),
  ),
}).annotate({ identifier: "PointInTimeRecoverySpecification" });

export type ContributorInsightsAction = "ENABLE" | "DISABLE";

export const ContributorInsightsAction = Schema.Literals([
  "ENABLE",
  "DISABLE",
]).annotate({ identifier: "ContributorInsightsAction" });

export type CreateReplicaAction = { readonly RegionName: string };

export const CreateReplicaAction = Schema.Struct({
  RegionName: Schema.String,
}).annotate({ identifier: "CreateReplicaAction" });

export type DeleteReplicaAction = { readonly RegionName: string };

export const DeleteReplicaAction = Schema.Struct({
  RegionName: Schema.String,
}).annotate({ identifier: "DeleteReplicaAction" });

export type ReplicaUpdate = {
  readonly Create?: CreateReplicaAction;
  readonly Delete?: DeleteReplicaAction;
};

export const ReplicaUpdate = Schema.Struct({
  Create: Schema.optionalKey(CreateReplicaAction),
  Delete: Schema.optionalKey(DeleteReplicaAction),
}).annotate({ identifier: "ReplicaUpdate" });

export type AutoScalingTargetTrackingScalingPolicyConfigurationUpdate = {
  readonly DisableScaleIn?: boolean;
  readonly ScaleInCooldown?: number;
  readonly ScaleOutCooldown?: number;
  readonly TargetValue: number;
};

export const AutoScalingTargetTrackingScalingPolicyConfigurationUpdate =
  Schema.Struct({
    DisableScaleIn: Schema.optionalKey(Schema.Boolean),
    ScaleInCooldown: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    ScaleOutCooldown: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    TargetValue: Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  }).annotate({
    identifier: "AutoScalingTargetTrackingScalingPolicyConfigurationUpdate",
  });

export type AutoScalingPolicyUpdate = {
  readonly PolicyName?: string;
  readonly TargetTrackingScalingPolicyConfiguration: AutoScalingTargetTrackingScalingPolicyConfigurationUpdate;
};

export const AutoScalingPolicyUpdate = Schema.Struct({
  PolicyName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[ -~]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[ -~]+$",
        }),
      ),
  ),
  TargetTrackingScalingPolicyConfiguration:
    AutoScalingTargetTrackingScalingPolicyConfigurationUpdate,
}).annotate({ identifier: "AutoScalingPolicyUpdate" });

export type AutoScalingSettingsUpdate = {
  readonly MinimumUnits?: number;
  readonly MaximumUnits?: number;
  readonly AutoScalingDisabled?: boolean;
  readonly AutoScalingRoleArn?: string;
  readonly ScalingPolicyUpdate?: AutoScalingPolicyUpdate;
};

export const AutoScalingSettingsUpdate = Schema.Struct({
  MinimumUnits: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
  ),
  MaximumUnits: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
  ),
  AutoScalingDisabled: Schema.optionalKey(Schema.Boolean),
  AutoScalingRoleArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1600).annotate({
          expected: "a string with at most 1600 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
        }),
      ),
  ),
  ScalingPolicyUpdate: Schema.optionalKey(AutoScalingPolicyUpdate),
}).annotate({ identifier: "AutoScalingSettingsUpdate" });

export type GlobalTableGlobalSecondaryIndexSettingsUpdate = {
  readonly IndexName: string;
  readonly ProvisionedWriteCapacityUnits?: number;
  readonly ProvisionedWriteCapacityAutoScalingSettingsUpdate?: AutoScalingSettingsUpdate;
};

export const GlobalTableGlobalSecondaryIndexSettingsUpdate = Schema.Struct({
  IndexName: Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9_.-]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9_.-]+$",
      }),
    ),
  ProvisionedWriteCapacityUnits: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
  ),
  ProvisionedWriteCapacityAutoScalingSettingsUpdate: Schema.optionalKey(
    AutoScalingSettingsUpdate,
  ),
}).annotate({ identifier: "GlobalTableGlobalSecondaryIndexSettingsUpdate" });

export type ReplicaGlobalSecondaryIndexSettingsUpdate = {
  readonly IndexName: string;
  readonly ProvisionedReadCapacityUnits?: number;
  readonly ProvisionedReadCapacityAutoScalingSettingsUpdate?: AutoScalingSettingsUpdate;
};

export const ReplicaGlobalSecondaryIndexSettingsUpdate = Schema.Struct({
  IndexName: Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9_.-]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9_.-]+$",
      }),
    ),
  ProvisionedReadCapacityUnits: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
  ),
  ProvisionedReadCapacityAutoScalingSettingsUpdate: Schema.optionalKey(
    AutoScalingSettingsUpdate,
  ),
}).annotate({ identifier: "ReplicaGlobalSecondaryIndexSettingsUpdate" });

export type ReplicaSettingsUpdate = {
  readonly RegionName: string;
  readonly ReplicaProvisionedReadCapacityUnits?: number;
  readonly ReplicaProvisionedReadCapacityAutoScalingSettingsUpdate?: AutoScalingSettingsUpdate;
  readonly ReplicaGlobalSecondaryIndexSettingsUpdate?: globalThis.ReadonlyArray<ReplicaGlobalSecondaryIndexSettingsUpdate>;
  readonly ReplicaTableClass?: TableClass;
};

export const ReplicaSettingsUpdate = Schema.Struct({
  RegionName: Schema.String,
  ReplicaProvisionedReadCapacityUnits: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
  ),
  ReplicaProvisionedReadCapacityAutoScalingSettingsUpdate: Schema.optionalKey(
    AutoScalingSettingsUpdate,
  ),
  ReplicaGlobalSecondaryIndexSettingsUpdate: Schema.optionalKey(
    Schema.Array(ReplicaGlobalSecondaryIndexSettingsUpdate)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(20).annotate({
          expected: "a value with a length of at most 20",
        }),
      ),
  ),
  ReplicaTableClass: Schema.optionalKey(TableClass),
}).annotate({ identifier: "ReplicaSettingsUpdate" });

export type AttributeAction = "ADD" | "PUT" | "DELETE";

export const AttributeAction = Schema.Literals([
  "ADD",
  "PUT",
  "DELETE",
]).annotate({ identifier: "AttributeAction" });

export type AttributeValueUpdate = {
  readonly Value?: AttributeValue;
  readonly Action?: AttributeAction;
};

export const AttributeValueUpdate = Schema.Struct({
  Value: Schema.optionalKey(AttributeValue),
  Action: Schema.optionalKey(AttributeAction),
}).annotate({ identifier: "AttributeValueUpdate" });

export type AttributeUpdates = { readonly [x: string]: AttributeValueUpdate };

export const AttributeUpdates = Schema.Record(
  Schema.String,
  AttributeValueUpdate,
).check(
  Schema.isPropertyNames(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(65535).annotate({
        expected: "a string with at most 65535 code points",
      }),
    ),
  ).annotate({
    expected: "an object with property names matching the schema",
    identifier: "AttributeUpdates",
  }),
);

export type UpdateKinesisStreamingConfiguration = {
  readonly ApproximateCreationDateTimePrecision?: ApproximateCreationDateTimePrecision;
};

export const UpdateKinesisStreamingConfiguration = Schema.Struct({
  ApproximateCreationDateTimePrecision: Schema.optionalKey(
    ApproximateCreationDateTimePrecision,
  ),
}).annotate({ identifier: "UpdateKinesisStreamingConfiguration" });

export type UpdateGlobalSecondaryIndexAction = {
  readonly IndexName: string;
  readonly ProvisionedThroughput?: ProvisionedThroughput;
  readonly OnDemandThroughput?: OnDemandThroughput;
  readonly WarmThroughput?: WarmThroughput;
};

export const UpdateGlobalSecondaryIndexAction = Schema.Struct({
  IndexName: Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9_.-]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9_.-]+$",
      }),
    ),
  ProvisionedThroughput: Schema.optionalKey(ProvisionedThroughput),
  OnDemandThroughput: Schema.optionalKey(OnDemandThroughput),
  WarmThroughput: Schema.optionalKey(WarmThroughput),
}).annotate({ identifier: "UpdateGlobalSecondaryIndexAction" });

export type CreateGlobalSecondaryIndexAction = {
  readonly IndexName: string;
  readonly KeySchema: globalThis.ReadonlyArray<KeySchemaElement>;
  readonly Projection: Projection;
  readonly ProvisionedThroughput?: ProvisionedThroughput;
  readonly OnDemandThroughput?: OnDemandThroughput;
  readonly WarmThroughput?: WarmThroughput;
};

export const CreateGlobalSecondaryIndexAction = Schema.Struct({
  IndexName: Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9_.-]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9_.-]+$",
      }),
    ),
  KeySchema: Schema.Array(KeySchemaElement).check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
  Projection: Projection,
  ProvisionedThroughput: Schema.optionalKey(ProvisionedThroughput),
  OnDemandThroughput: Schema.optionalKey(OnDemandThroughput),
  WarmThroughput: Schema.optionalKey(WarmThroughput),
}).annotate({ identifier: "CreateGlobalSecondaryIndexAction" });

export type DeleteGlobalSecondaryIndexAction = { readonly IndexName: string };

export const DeleteGlobalSecondaryIndexAction = Schema.Struct({
  IndexName: Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9_.-]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9_.-]+$",
      }),
    ),
}).annotate({ identifier: "DeleteGlobalSecondaryIndexAction" });

export type GlobalSecondaryIndexUpdate = {
  readonly Update?: UpdateGlobalSecondaryIndexAction;
  readonly Create?: CreateGlobalSecondaryIndexAction;
  readonly Delete?: DeleteGlobalSecondaryIndexAction;
};

export const GlobalSecondaryIndexUpdate = Schema.Struct({
  Update: Schema.optionalKey(UpdateGlobalSecondaryIndexAction),
  Create: Schema.optionalKey(CreateGlobalSecondaryIndexAction),
  Delete: Schema.optionalKey(DeleteGlobalSecondaryIndexAction),
}).annotate({ identifier: "GlobalSecondaryIndexUpdate" });

export type ReplicaGlobalSecondaryIndex = {
  readonly IndexName: string;
  readonly ProvisionedThroughputOverride?: ProvisionedThroughputOverride;
  readonly OnDemandThroughputOverride?: OnDemandThroughputOverride;
};

export const ReplicaGlobalSecondaryIndex = Schema.Struct({
  IndexName: Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9_.-]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9_.-]+$",
      }),
    ),
  ProvisionedThroughputOverride: Schema.optionalKey(
    ProvisionedThroughputOverride,
  ),
  OnDemandThroughputOverride: Schema.optionalKey(OnDemandThroughputOverride),
}).annotate({ identifier: "ReplicaGlobalSecondaryIndex" });

export type CreateReplicationGroupMemberAction = {
  readonly RegionName: string;
  readonly KMSMasterKeyId?: string;
  readonly ProvisionedThroughputOverride?: ProvisionedThroughputOverride;
  readonly OnDemandThroughputOverride?: OnDemandThroughputOverride;
  readonly GlobalSecondaryIndexes?: globalThis.ReadonlyArray<ReplicaGlobalSecondaryIndex>;
  readonly TableClassOverride?: TableClass;
};

export const CreateReplicationGroupMemberAction = Schema.Struct({
  RegionName: Schema.String,
  KMSMasterKeyId: Schema.optionalKey(Schema.String),
  ProvisionedThroughputOverride: Schema.optionalKey(
    ProvisionedThroughputOverride,
  ),
  OnDemandThroughputOverride: Schema.optionalKey(OnDemandThroughputOverride),
  GlobalSecondaryIndexes: Schema.optionalKey(
    Schema.Array(ReplicaGlobalSecondaryIndex).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  TableClassOverride: Schema.optionalKey(TableClass),
}).annotate({ identifier: "CreateReplicationGroupMemberAction" });

export type UpdateReplicationGroupMemberAction = {
  readonly RegionName: string;
  readonly KMSMasterKeyId?: string;
  readonly ProvisionedThroughputOverride?: ProvisionedThroughputOverride;
  readonly OnDemandThroughputOverride?: OnDemandThroughputOverride;
  readonly GlobalSecondaryIndexes?: globalThis.ReadonlyArray<ReplicaGlobalSecondaryIndex>;
  readonly TableClassOverride?: TableClass;
};

export const UpdateReplicationGroupMemberAction = Schema.Struct({
  RegionName: Schema.String,
  KMSMasterKeyId: Schema.optionalKey(Schema.String),
  ProvisionedThroughputOverride: Schema.optionalKey(
    ProvisionedThroughputOverride,
  ),
  OnDemandThroughputOverride: Schema.optionalKey(OnDemandThroughputOverride),
  GlobalSecondaryIndexes: Schema.optionalKey(
    Schema.Array(ReplicaGlobalSecondaryIndex).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  TableClassOverride: Schema.optionalKey(TableClass),
}).annotate({ identifier: "UpdateReplicationGroupMemberAction" });

export type DeleteReplicationGroupMemberAction = {
  readonly RegionName: string;
};

export const DeleteReplicationGroupMemberAction = Schema.Struct({
  RegionName: Schema.String,
}).annotate({ identifier: "DeleteReplicationGroupMemberAction" });

export type DisassociationMode = "WAIT_FOR_REPLICATION";

export const DisassociationMode = Schema.Literal(
  "WAIT_FOR_REPLICATION",
).annotate({ identifier: "DisassociationMode" });

export type DisassociateReplicationGroupMemberAction = {
  readonly RegionName: string;
  readonly DisassociationMode: DisassociationMode;
};

export const DisassociateReplicationGroupMemberAction = Schema.Struct({
  RegionName: Schema.String,
  DisassociationMode: DisassociationMode,
}).annotate({ identifier: "DisassociateReplicationGroupMemberAction" });

export type ReplicationGroupUpdate = {
  readonly Create?: CreateReplicationGroupMemberAction;
  readonly Update?: UpdateReplicationGroupMemberAction;
  readonly Delete?: DeleteReplicationGroupMemberAction;
  readonly Disassociate?: DisassociateReplicationGroupMemberAction;
};

export const ReplicationGroupUpdate = Schema.Struct({
  Create: Schema.optionalKey(CreateReplicationGroupMemberAction),
  Update: Schema.optionalKey(UpdateReplicationGroupMemberAction),
  Delete: Schema.optionalKey(DeleteReplicationGroupMemberAction),
  Disassociate: Schema.optionalKey(DisassociateReplicationGroupMemberAction),
}).annotate({ identifier: "ReplicationGroupUpdate" });

export type CreateGlobalTableWitnessGroupMemberAction = {
  readonly RegionName: string;
};

export const CreateGlobalTableWitnessGroupMemberAction = Schema.Struct({
  RegionName: Schema.String,
}).annotate({ identifier: "CreateGlobalTableWitnessGroupMemberAction" });

export type DeleteGlobalTableWitnessGroupMemberAction = {
  readonly RegionName: string;
};

export const DeleteGlobalTableWitnessGroupMemberAction = Schema.Struct({
  RegionName: Schema.String,
}).annotate({ identifier: "DeleteGlobalTableWitnessGroupMemberAction" });

export type GlobalTableWitnessGroupUpdate = {
  readonly Create?: CreateGlobalTableWitnessGroupMemberAction;
  readonly Delete?: DeleteGlobalTableWitnessGroupMemberAction;
};

export const GlobalTableWitnessGroupUpdate = Schema.Struct({
  Create: Schema.optionalKey(CreateGlobalTableWitnessGroupMemberAction),
  Delete: Schema.optionalKey(DeleteGlobalTableWitnessGroupMemberAction),
}).annotate({ identifier: "GlobalTableWitnessGroupUpdate" });

export type CreateVectorIndexAction = {
  readonly IndexName: string;
  readonly VectorAttribute: VectorAttributeDefinition;
  readonly SearchSchema?: globalThis.ReadonlyArray<SearchSchemaElement>;
  readonly Projection: Projection;
  readonly Dimensions: number;
  readonly DistanceFunction: VectorDistanceFunction;
};

export const CreateVectorIndexAction = Schema.Struct({
  IndexName: Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9_.-]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9_.-]+$",
      }),
    ),
  VectorAttribute: VectorAttributeDefinition,
  SearchSchema: Schema.optionalKey(
    Schema.Array(SearchSchemaElement).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  Projection: Projection,
  Dimensions: Schema.Number.annotate({ format: "int64" })
    .check(Schema.isInt().annotate({ expected: "an integer" }))
    .check(
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
  DistanceFunction: VectorDistanceFunction,
}).annotate({ identifier: "CreateVectorIndexAction" });

export type DeleteVectorIndexAction = { readonly IndexName: string };

export const DeleteVectorIndexAction = Schema.Struct({
  IndexName: Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9_.-]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9_.-]+$",
      }),
    ),
}).annotate({ identifier: "DeleteVectorIndexAction" });

export type VectorIndexUpdate = {
  readonly Create?: CreateVectorIndexAction;
  readonly Delete?: DeleteVectorIndexAction;
};

export const VectorIndexUpdate = Schema.Struct({
  Create: Schema.optionalKey(CreateVectorIndexAction),
  Delete: Schema.optionalKey(DeleteVectorIndexAction),
}).annotate({ identifier: "VectorIndexUpdate" });

export type GlobalSecondaryIndexAutoScalingUpdate = {
  readonly IndexName?: string;
  readonly ProvisionedWriteCapacityAutoScalingUpdate?: AutoScalingSettingsUpdate;
};

export const GlobalSecondaryIndexAutoScalingUpdate = Schema.Struct({
  IndexName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9_.-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9_.-]+$",
        }),
      ),
  ),
  ProvisionedWriteCapacityAutoScalingUpdate: Schema.optionalKey(
    AutoScalingSettingsUpdate,
  ),
}).annotate({ identifier: "GlobalSecondaryIndexAutoScalingUpdate" });

export type ReplicaGlobalSecondaryIndexAutoScalingUpdate = {
  readonly IndexName?: string;
  readonly ProvisionedReadCapacityAutoScalingUpdate?: AutoScalingSettingsUpdate;
};

export const ReplicaGlobalSecondaryIndexAutoScalingUpdate = Schema.Struct({
  IndexName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9_.-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9_.-]+$",
        }),
      ),
  ),
  ProvisionedReadCapacityAutoScalingUpdate: Schema.optionalKey(
    AutoScalingSettingsUpdate,
  ),
}).annotate({ identifier: "ReplicaGlobalSecondaryIndexAutoScalingUpdate" });

export type ReplicaAutoScalingUpdate = {
  readonly RegionName: string;
  readonly ReplicaGlobalSecondaryIndexUpdates?: globalThis.ReadonlyArray<ReplicaGlobalSecondaryIndexAutoScalingUpdate>;
  readonly ReplicaProvisionedReadCapacityAutoScalingUpdate?: AutoScalingSettingsUpdate;
};

export const ReplicaAutoScalingUpdate = Schema.Struct({
  RegionName: Schema.String,
  ReplicaGlobalSecondaryIndexUpdates: Schema.optionalKey(
    Schema.Array(ReplicaGlobalSecondaryIndexAutoScalingUpdate),
  ),
  ReplicaProvisionedReadCapacityAutoScalingUpdate: Schema.optionalKey(
    AutoScalingSettingsUpdate,
  ),
}).annotate({ identifier: "ReplicaAutoScalingUpdate" });

export type TimeToLiveSpecification = {
  readonly Enabled: boolean;
  readonly AttributeName: string;
};

export const TimeToLiveSpecification = Schema.Struct({
  Enabled: Schema.Boolean,
  AttributeName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
  ),
}).annotate({ identifier: "TimeToLiveSpecification" });

export type BatchExecuteStatementInput = {
  readonly Statements: globalThis.ReadonlyArray<BatchStatementRequest>;
  readonly ReturnConsumedCapacity?: ReturnConsumedCapacity;
};

export const BatchExecuteStatementInput = Schema.Struct({
  Statements: Schema.Array(BatchStatementRequest)
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(25).annotate({
        expected: "a value with a length of at most 25",
      }),
    ),
  ReturnConsumedCapacity: Schema.optionalKey(ReturnConsumedCapacity),
});

export type BatchExecuteStatementOutput = {
  readonly Responses?: globalThis.ReadonlyArray<BatchStatementResponse>;
  readonly ConsumedCapacity?: globalThis.ReadonlyArray<ConsumedCapacity>;
};

export const BatchExecuteStatementOutput = Schema.Struct({
  Responses: Schema.optionalKey(Schema.Array(BatchStatementResponse)),
  ConsumedCapacity: Schema.optionalKey(Schema.Array(ConsumedCapacity)),
});

export type RequestLimitExceeded = {
  readonly message?: string;
  readonly ThrottlingReasons?: globalThis.ReadonlyArray<ThrottlingReason>;
};

export const RequestLimitExceeded = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
  ThrottlingReasons: Schema.optionalKey(Schema.Array(ThrottlingReason)),
});

export type ThrottlingException = {
  readonly message?: string;
  readonly throttlingReasons?: globalThis.ReadonlyArray<ThrottlingReason>;
};

export const ThrottlingException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
  throttlingReasons: Schema.optionalKey(Schema.Array(ThrottlingReason)),
});

export type InternalServerError = { readonly message?: string };

export const InternalServerError = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type BatchGetItemInput = {
  readonly RequestItems: BatchGetRequestMap;
  readonly ReturnConsumedCapacity?: ReturnConsumedCapacity;
};

export const BatchGetItemInput = Schema.Struct({
  RequestItems: BatchGetRequestMap,
  ReturnConsumedCapacity: Schema.optionalKey(ReturnConsumedCapacity),
});

export type BatchGetItemOutput = {
  readonly Responses?: BatchGetResponseMap;
  readonly UnprocessedKeys?: BatchGetRequestMap;
  readonly ConsumedCapacity?: globalThis.ReadonlyArray<ConsumedCapacity>;
};

export const BatchGetItemOutput = Schema.Struct({
  Responses: Schema.optionalKey(BatchGetResponseMap),
  UnprocessedKeys: Schema.optionalKey(BatchGetRequestMap),
  ConsumedCapacity: Schema.optionalKey(Schema.Array(ConsumedCapacity)),
});

export type ProvisionedThroughputExceededException = {
  readonly message?: string;
  readonly ThrottlingReasons?: globalThis.ReadonlyArray<ThrottlingReason>;
};

export const ProvisionedThroughputExceededException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
  ThrottlingReasons: Schema.optionalKey(Schema.Array(ThrottlingReason)),
});

export type ResourceNotFoundException = { readonly message?: string };

export const ResourceNotFoundException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidEndpointException = { readonly Message?: string };

export const InvalidEndpointException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type BatchWriteItemInput = {
  readonly RequestItems: BatchWriteItemRequestMap;
  readonly ReturnConsumedCapacity?: ReturnConsumedCapacity;
  readonly ReturnItemCollectionMetrics?: ReturnItemCollectionMetrics;
};

export const BatchWriteItemInput = Schema.Struct({
  RequestItems: BatchWriteItemRequestMap,
  ReturnConsumedCapacity: Schema.optionalKey(ReturnConsumedCapacity),
  ReturnItemCollectionMetrics: Schema.optionalKey(ReturnItemCollectionMetrics),
});

export type BatchWriteItemOutput = {
  readonly UnprocessedItems?: BatchWriteItemRequestMap;
  readonly ItemCollectionMetrics?: ItemCollectionMetricsPerTable;
  readonly ConsumedCapacity?: globalThis.ReadonlyArray<ConsumedCapacity>;
};

export const BatchWriteItemOutput = Schema.Struct({
  UnprocessedItems: Schema.optionalKey(BatchWriteItemRequestMap),
  ItemCollectionMetrics: Schema.optionalKey(ItemCollectionMetricsPerTable),
  ConsumedCapacity: Schema.optionalKey(Schema.Array(ConsumedCapacity)),
});

export type ItemCollectionSizeLimitExceededException = {
  readonly message?: string;
};

export const ItemCollectionSizeLimitExceededException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type ReplicatedWriteConflictException = { readonly message?: string };

export const ReplicatedWriteConflictException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type CreateBackupInput = {
  readonly TableName: string;
  readonly BackupName: string;
};

export const CreateBackupInput = Schema.Struct({
  TableName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
  ),
  BackupName: Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9_.-]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9_.-]+$",
      }),
    ),
});

export type CreateBackupOutput = { readonly BackupDetails?: BackupDetails };

export const CreateBackupOutput = Schema.Struct({
  BackupDetails: Schema.optionalKey(BackupDetails),
});

export type BackupInUseException = { readonly message?: string };

export const BackupInUseException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type ContinuousBackupsUnavailableException = {
  readonly message?: string;
};

export const ContinuousBackupsUnavailableException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type LimitExceededException = { readonly message?: string };

export const LimitExceededException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type TableInUseException = { readonly message?: string };

export const TableInUseException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type TableNotFoundException = { readonly message?: string };

export const TableNotFoundException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type CreateGlobalTableInput = {
  readonly GlobalTableName: string;
  readonly ReplicationGroup: globalThis.ReadonlyArray<Replica>;
};

export const CreateGlobalTableInput = Schema.Struct({
  GlobalTableName: Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9_.-]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9_.-]+$",
      }),
    ),
  ReplicationGroup: Schema.Array(Replica),
});

export type CreateGlobalTableOutput = {
  readonly GlobalTableDescription?: GlobalTableDescription;
};

export const CreateGlobalTableOutput = Schema.Struct({
  GlobalTableDescription: Schema.optionalKey(GlobalTableDescription),
});

export type GlobalTableAlreadyExistsException = { readonly message?: string };

export const GlobalTableAlreadyExistsException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type CreateTableInput = {
  readonly AttributeDefinitions?: globalThis.ReadonlyArray<AttributeDefinition>;
  readonly TableName: string;
  readonly KeySchema?: globalThis.ReadonlyArray<KeySchemaElement>;
  readonly LocalSecondaryIndexes?: globalThis.ReadonlyArray<LocalSecondaryIndex>;
  readonly GlobalSecondaryIndexes?: globalThis.ReadonlyArray<GlobalSecondaryIndex>;
  readonly BillingMode?: BillingMode;
  readonly ProvisionedThroughput?: ProvisionedThroughput;
  readonly StreamSpecification?: StreamSpecification;
  readonly SSESpecification?: SSESpecification;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly TableClass?: TableClass;
  readonly DeletionProtectionEnabled?: boolean;
  readonly WarmThroughput?: WarmThroughput;
  readonly ResourcePolicy?: string;
  readonly OnDemandThroughput?: OnDemandThroughput;
  readonly GlobalTableSourceArn?: string;
  readonly GlobalTableSettingsReplicationMode?: GlobalTableSettingsReplicationMode;
  readonly VectorIndexes?: globalThis.ReadonlyArray<VectorIndex>;
};

export const CreateTableInput = Schema.Struct({
  AttributeDefinitions: Schema.optionalKey(Schema.Array(AttributeDefinition)),
  TableName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
  ),
  KeySchema: Schema.optionalKey(
    Schema.Array(KeySchemaElement).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  LocalSecondaryIndexes: Schema.optionalKey(Schema.Array(LocalSecondaryIndex)),
  GlobalSecondaryIndexes: Schema.optionalKey(
    Schema.Array(GlobalSecondaryIndex),
  ),
  BillingMode: Schema.optionalKey(BillingMode),
  ProvisionedThroughput: Schema.optionalKey(ProvisionedThroughput),
  StreamSpecification: Schema.optionalKey(StreamSpecification),
  SSESpecification: Schema.optionalKey(SSESpecification),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
  TableClass: Schema.optionalKey(TableClass),
  DeletionProtectionEnabled: Schema.optionalKey(Schema.Boolean),
  WarmThroughput: Schema.optionalKey(WarmThroughput),
  ResourcePolicy: Schema.optionalKey(Schema.String),
  OnDemandThroughput: Schema.optionalKey(OnDemandThroughput),
  GlobalTableSourceArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  GlobalTableSettingsReplicationMode: Schema.optionalKey(
    GlobalTableSettingsReplicationMode,
  ),
  VectorIndexes: Schema.optionalKey(Schema.Array(VectorIndex)),
});

export type CreateTableOutput = {
  readonly TableDescription?: TableDescription;
};

export const CreateTableOutput = Schema.Struct({
  TableDescription: Schema.optionalKey(TableDescription),
});

export type ResourceInUseException = { readonly message?: string };

export const ResourceInUseException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DeleteBackupInput = { readonly BackupArn: string };

export const DeleteBackupInput = Schema.Struct({
  BackupArn: Schema.String.check(
    Schema.isMinCodePoints(37).annotate({
      expected: "a string with at least 37 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
  ),
});

export type DeleteBackupOutput = {
  readonly BackupDescription?: BackupDescription;
};

export const DeleteBackupOutput = Schema.Struct({
  BackupDescription: Schema.optionalKey(BackupDescription),
});

export type BackupNotFoundException = { readonly message?: string };

export const BackupNotFoundException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DeleteItemInput = {
  readonly TableName: string;
  readonly Key: Key;
  readonly Expected?: ExpectedAttributeMap;
  readonly ConditionalOperator?: ConditionalOperator;
  readonly ReturnValues?: ReturnValue;
  readonly ReturnConsumedCapacity?: ReturnConsumedCapacity;
  readonly ReturnItemCollectionMetrics?: ReturnItemCollectionMetrics;
  readonly ConditionExpression?: string;
  readonly ExpressionAttributeNames?: ExpressionAttributeNameMap;
  readonly ExpressionAttributeValues?: ExpressionAttributeValueMap;
  readonly ReturnValuesOnConditionCheckFailure?: ReturnValuesOnConditionCheckFailure;
};

export const DeleteItemInput = Schema.Struct({
  TableName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
  ),
  Key: Key,
  Expected: Schema.optionalKey(ExpectedAttributeMap),
  ConditionalOperator: Schema.optionalKey(ConditionalOperator),
  ReturnValues: Schema.optionalKey(ReturnValue),
  ReturnConsumedCapacity: Schema.optionalKey(ReturnConsumedCapacity),
  ReturnItemCollectionMetrics: Schema.optionalKey(ReturnItemCollectionMetrics),
  ConditionExpression: Schema.optionalKey(Schema.String),
  ExpressionAttributeNames: Schema.optionalKey(ExpressionAttributeNameMap),
  ExpressionAttributeValues: Schema.optionalKey(ExpressionAttributeValueMap),
  ReturnValuesOnConditionCheckFailure: Schema.optionalKey(
    ReturnValuesOnConditionCheckFailure,
  ),
});

export type DeleteItemOutput = {
  readonly Attributes?: AttributeMap;
  readonly ConsumedCapacity?: ConsumedCapacity;
  readonly ItemCollectionMetrics?: ItemCollectionMetrics;
};

export const DeleteItemOutput = Schema.Struct({
  Attributes: Schema.optionalKey(AttributeMap),
  ConsumedCapacity: Schema.optionalKey(ConsumedCapacity),
  ItemCollectionMetrics: Schema.optionalKey(ItemCollectionMetrics),
});

export type ConditionalCheckFailedException = {
  readonly message?: string;
  readonly Item?: AttributeMap;
};

export const ConditionalCheckFailedException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
  Item: Schema.optionalKey(AttributeMap),
});

export type TransactionConflictException = { readonly message?: string };

export const TransactionConflictException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DeleteResourcePolicyInput = {
  readonly ResourceArn: string;
  readonly ExpectedRevisionId?: string;
};

export const DeleteResourcePolicyInput = Schema.Struct({
  ResourceArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(1283).annotate({
      expected: "a string with at most 1283 code points",
    }),
  ),
  ExpectedRevisionId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    ),
  ),
});

export type DeleteResourcePolicyOutput = { readonly RevisionId?: string };

export const DeleteResourcePolicyOutput = Schema.Struct({
  RevisionId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    ),
  ),
});

export type PolicyNotFoundException = { readonly message?: string };

export const PolicyNotFoundException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DeleteTableInput = { readonly TableName: string };

export const DeleteTableInput = Schema.Struct({
  TableName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
  ),
});

export type DeleteTableOutput = {
  readonly TableDescription?: TableDescription;
};

export const DeleteTableOutput = Schema.Struct({
  TableDescription: Schema.optionalKey(TableDescription),
});

export type DescribeBackupInput = { readonly BackupArn: string };

export const DescribeBackupInput = Schema.Struct({
  BackupArn: Schema.String.check(
    Schema.isMinCodePoints(37).annotate({
      expected: "a string with at least 37 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
  ),
});

export type DescribeBackupOutput = {
  readonly BackupDescription?: BackupDescription;
};

export const DescribeBackupOutput = Schema.Struct({
  BackupDescription: Schema.optionalKey(BackupDescription),
});

export type DescribeContinuousBackupsInput = { readonly TableName: string };

export const DescribeContinuousBackupsInput = Schema.Struct({
  TableName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
  ),
});

export type DescribeContinuousBackupsOutput = {
  readonly ContinuousBackupsDescription?: ContinuousBackupsDescription;
};

export const DescribeContinuousBackupsOutput = Schema.Struct({
  ContinuousBackupsDescription: Schema.optionalKey(
    ContinuousBackupsDescription,
  ),
});

export type DescribeContributorInsightsInput = {
  readonly TableName: string;
  readonly IndexName?: string;
};

export const DescribeContributorInsightsInput = Schema.Struct({
  TableName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
  ),
  IndexName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9_.-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9_.-]+$",
        }),
      ),
  ),
});

export type DescribeContributorInsightsOutput = {
  readonly TableName?: string;
  readonly IndexName?: string;
  readonly ContributorInsightsRuleList?: globalThis.ReadonlyArray<string>;
  readonly ContributorInsightsStatus?: ContributorInsightsStatus;
  readonly LastUpdateDateTime?: number;
  readonly FailureException?: FailureException;
  readonly ContributorInsightsMode?: ContributorInsightsMode;
};

export const DescribeContributorInsightsOutput = Schema.Struct({
  TableName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9_.-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9_.-]+$",
        }),
      ),
  ),
  IndexName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9_.-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9_.-]+$",
        }),
      ),
  ),
  ContributorInsightsRuleList: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[A-Za-z0-9][-A-Za-z0-9_.]{0,126}[A-Za-z0-9]$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[A-Za-z0-9][-A-Za-z0-9_.]{0,126}[A-Za-z0-9]$",
        }),
      ),
    ),
  ),
  ContributorInsightsStatus: Schema.optionalKey(ContributorInsightsStatus),
  LastUpdateDateTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  FailureException: Schema.optionalKey(FailureException),
  ContributorInsightsMode: Schema.optionalKey(ContributorInsightsMode),
});

export type DescribeEndpointsRequest = { readonly [x: string]: never };

export const DescribeEndpointsRequest = Schema.Record(
  Schema.String,
  Schema.Never,
);

export type DescribeEndpointsResponse = {
  readonly Endpoints: globalThis.ReadonlyArray<Endpoint>;
};

export const DescribeEndpointsResponse = Schema.Struct({
  Endpoints: Schema.Array(Endpoint),
});

export type DescribeExportInput = { readonly ExportArn: string };

export const DescribeExportInput = Schema.Struct({
  ExportArn: Schema.String.check(
    Schema.isMinCodePoints(37).annotate({
      expected: "a string with at least 37 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
  ),
});

export type DescribeExportOutput = {
  readonly ExportDescription?: ExportDescription;
};

export const DescribeExportOutput = Schema.Struct({
  ExportDescription: Schema.optionalKey(ExportDescription),
});

export type ExportNotFoundException = { readonly message?: string };

export const ExportNotFoundException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DescribeGlobalTableInput = { readonly GlobalTableName: string };

export const DescribeGlobalTableInput = Schema.Struct({
  GlobalTableName: Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9_.-]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9_.-]+$",
      }),
    ),
});

export type DescribeGlobalTableOutput = {
  readonly GlobalTableDescription?: GlobalTableDescription;
};

export const DescribeGlobalTableOutput = Schema.Struct({
  GlobalTableDescription: Schema.optionalKey(GlobalTableDescription),
});

export type GlobalTableNotFoundException = { readonly message?: string };

export const GlobalTableNotFoundException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DescribeGlobalTableSettingsInput = {
  readonly GlobalTableName: string;
};

export const DescribeGlobalTableSettingsInput = Schema.Struct({
  GlobalTableName: Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9_.-]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9_.-]+$",
      }),
    ),
});

export type DescribeGlobalTableSettingsOutput = {
  readonly GlobalTableName?: string;
  readonly ReplicaSettings?: globalThis.ReadonlyArray<ReplicaSettingsDescription>;
};

export const DescribeGlobalTableSettingsOutput = Schema.Struct({
  GlobalTableName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9_.-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9_.-]+$",
        }),
      ),
  ),
  ReplicaSettings: Schema.optionalKey(Schema.Array(ReplicaSettingsDescription)),
});

export type DescribeImportInput = { readonly ImportArn: string };

export const DescribeImportInput = Schema.Struct({
  ImportArn: Schema.String.check(
    Schema.isMinCodePoints(37).annotate({
      expected: "a string with at least 37 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
  ),
});

export type DescribeImportOutput = {
  readonly ImportTableDescription: ImportTableDescription;
};

export const DescribeImportOutput = Schema.Struct({
  ImportTableDescription: ImportTableDescription,
});

export type ImportNotFoundException = { readonly message?: string };

export const ImportNotFoundException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DescribeKinesisStreamingDestinationInput = {
  readonly TableName: string;
};

export const DescribeKinesisStreamingDestinationInput = Schema.Struct({
  TableName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
  ),
});

export type DescribeKinesisStreamingDestinationOutput = {
  readonly TableName?: string;
  readonly KinesisDataStreamDestinations?: globalThis.ReadonlyArray<KinesisDataStreamDestination>;
};

export const DescribeKinesisStreamingDestinationOutput = Schema.Struct({
  TableName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9_.-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9_.-]+$",
        }),
      ),
  ),
  KinesisDataStreamDestinations: Schema.optionalKey(
    Schema.Array(KinesisDataStreamDestination),
  ),
});

export type DescribeLimitsInput = { readonly [x: string]: never };

export const DescribeLimitsInput = Schema.Record(Schema.String, Schema.Never);

export type DescribeLimitsOutput = {
  readonly AccountMaxReadCapacityUnits?: number;
  readonly AccountMaxWriteCapacityUnits?: number;
  readonly TableMaxReadCapacityUnits?: number;
  readonly TableMaxWriteCapacityUnits?: number;
};

export const DescribeLimitsOutput = Schema.Struct({
  AccountMaxReadCapacityUnits: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
  ),
  AccountMaxWriteCapacityUnits: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
  ),
  TableMaxReadCapacityUnits: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
  ),
  TableMaxWriteCapacityUnits: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
  ),
});

export type DescribeTableInput = { readonly TableName: string };

export const DescribeTableInput = Schema.Struct({
  TableName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
  ),
});

export type DescribeTableOutput = { readonly Table?: TableDescription };

export const DescribeTableOutput = Schema.Struct({
  Table: Schema.optionalKey(TableDescription),
});

export type DescribeTableReplicaAutoScalingInput = {
  readonly TableName: string;
};

export const DescribeTableReplicaAutoScalingInput = Schema.Struct({
  TableName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
  ),
});

export type DescribeTableReplicaAutoScalingOutput = {
  readonly TableAutoScalingDescription?: TableAutoScalingDescription;
};

export const DescribeTableReplicaAutoScalingOutput = Schema.Struct({
  TableAutoScalingDescription: Schema.optionalKey(TableAutoScalingDescription),
});

export type DescribeTimeToLiveInput = { readonly TableName: string };

export const DescribeTimeToLiveInput = Schema.Struct({
  TableName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
  ),
});

export type DescribeTimeToLiveOutput = {
  readonly TimeToLiveDescription?: TimeToLiveDescription;
};

export const DescribeTimeToLiveOutput = Schema.Struct({
  TimeToLiveDescription: Schema.optionalKey(TimeToLiveDescription),
});

export type KinesisStreamingDestinationInput = {
  readonly TableName: string;
  readonly StreamArn: string;
  readonly EnableKinesisStreamingConfiguration?: EnableKinesisStreamingConfiguration;
};

export const KinesisStreamingDestinationInput = Schema.Struct({
  TableName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
  ),
  StreamArn: Schema.String.check(
    Schema.isMinCodePoints(37).annotate({
      expected: "a string with at least 37 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
  ),
  EnableKinesisStreamingConfiguration: Schema.optionalKey(
    EnableKinesisStreamingConfiguration,
  ),
});

export type KinesisStreamingDestinationOutput = {
  readonly TableName?: string;
  readonly StreamArn?: string;
  readonly DestinationStatus?: DestinationStatus;
  readonly EnableKinesisStreamingConfiguration?: EnableKinesisStreamingConfiguration;
};

export const KinesisStreamingDestinationOutput = Schema.Struct({
  TableName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9_.-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9_.-]+$",
        }),
      ),
  ),
  StreamArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(37).annotate({
        expected: "a string with at least 37 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  DestinationStatus: Schema.optionalKey(DestinationStatus),
  EnableKinesisStreamingConfiguration: Schema.optionalKey(
    EnableKinesisStreamingConfiguration,
  ),
});

export type ExecuteStatementInput = {
  readonly Statement: string;
  readonly Parameters?: globalThis.ReadonlyArray<AttributeValue>;
  readonly ConsistentRead?: boolean;
  readonly NextToken?: string;
  readonly ReturnConsumedCapacity?: ReturnConsumedCapacity;
  readonly Limit?: number;
  readonly ReturnValuesOnConditionCheckFailure?: ReturnValuesOnConditionCheckFailure;
};

export const ExecuteStatementInput = Schema.Struct({
  Statement: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(8192).annotate({
      expected: "a string with at most 8192 code points",
    }),
  ),
  Parameters: Schema.optionalKey(
    Schema.Array(AttributeValue).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  ConsistentRead: Schema.optionalKey(Schema.Boolean),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(32768).annotate({
        expected: "a string with at most 32768 code points",
      }),
    ),
  ),
  ReturnConsumedCapacity: Schema.optionalKey(ReturnConsumedCapacity),
  Limit: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
  ),
  ReturnValuesOnConditionCheckFailure: Schema.optionalKey(
    ReturnValuesOnConditionCheckFailure,
  ),
});

export type ExecuteStatementOutput = {
  readonly Items?: globalThis.ReadonlyArray<AttributeMap>;
  readonly NextToken?: string;
  readonly ConsumedCapacity?: ConsumedCapacity;
  readonly LastEvaluatedKey?: Key;
};

export const ExecuteStatementOutput = Schema.Struct({
  Items: Schema.optionalKey(Schema.Array(AttributeMap)),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(32768).annotate({
        expected: "a string with at most 32768 code points",
      }),
    ),
  ),
  ConsumedCapacity: Schema.optionalKey(ConsumedCapacity),
  LastEvaluatedKey: Schema.optionalKey(Key),
});

export type DuplicateItemException = { readonly message?: string };

export const DuplicateItemException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type ExecuteTransactionInput = {
  readonly TransactStatements: globalThis.ReadonlyArray<ParameterizedStatement>;
  readonly ClientRequestToken?: string;
  readonly ReturnConsumedCapacity?: ReturnConsumedCapacity;
};

export const ExecuteTransactionInput = Schema.Struct({
  TransactStatements: Schema.Array(ParameterizedStatement)
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(100).annotate({
        expected: "a value with a length of at most 100",
      }),
    ),
  ClientRequestToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(36).annotate({
        expected: "a string with at most 36 code points",
      }),
    ),
  ),
  ReturnConsumedCapacity: Schema.optionalKey(ReturnConsumedCapacity),
});

export type ExecuteTransactionOutput = {
  readonly Responses?: globalThis.ReadonlyArray<ItemResponse>;
  readonly ConsumedCapacity?: globalThis.ReadonlyArray<ConsumedCapacity>;
};

export const ExecuteTransactionOutput = Schema.Struct({
  Responses: Schema.optionalKey(
    Schema.Array(ItemResponse)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
  ),
  ConsumedCapacity: Schema.optionalKey(Schema.Array(ConsumedCapacity)),
});

export type IdempotentParameterMismatchException = {
  readonly Message?: string;
};

export const IdempotentParameterMismatchException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type TransactionCanceledException = {
  readonly Message?: string;
  readonly CancellationReasons?: globalThis.ReadonlyArray<CancellationReason>;
};

export const TransactionCanceledException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
  CancellationReasons: Schema.optionalKey(
    Schema.Array(CancellationReason)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
  ),
});

export type TransactionInProgressException = { readonly Message?: string };

export const TransactionInProgressException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type ExportTableToPointInTimeInput = {
  readonly TableArn: string;
  readonly ExportTime?: number;
  readonly ClientToken?: string;
  readonly S3Bucket: string;
  readonly S3BucketOwner?: string;
  readonly S3Prefix?: string;
  readonly S3SseAlgorithm?: S3SseAlgorithm;
  readonly S3SseKmsKeyId?: string;
  readonly ExportFormat?: ExportFormat;
  readonly ExportType?: ExportType;
  readonly IncrementalExportSpecification?: IncrementalExportSpecification;
  readonly FilterSpecification?: FilterSpecification;
};

export const ExportTableToPointInTimeInput = Schema.Struct({
  TableArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
  ),
  ExportTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  ClientToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[^\\$]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[^\\$]+$",
      }),
    ),
  ),
  S3Bucket: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-z0-9A-Z]+[\\.\\-\\w]*[a-z0-9A-Z]+$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^[a-z0-9A-Z]+[\\.\\-\\w]*[a-z0-9A-Z]+$",
      }),
    ),
  S3BucketOwner: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9]{12}$",
      }),
    ),
  ),
  S3Prefix: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  S3SseAlgorithm: Schema.optionalKey(S3SseAlgorithm),
  S3SseKmsKeyId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
  ExportFormat: Schema.optionalKey(ExportFormat),
  ExportType: Schema.optionalKey(ExportType),
  IncrementalExportSpecification: Schema.optionalKey(
    IncrementalExportSpecification,
  ),
  FilterSpecification: Schema.optionalKey(FilterSpecification),
});

export type ExportTableToPointInTimeOutput = {
  readonly ExportDescription?: ExportDescription;
};

export const ExportTableToPointInTimeOutput = Schema.Struct({
  ExportDescription: Schema.optionalKey(ExportDescription),
});

export type ExportConflictException = { readonly message?: string };

export const ExportConflictException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidExportTimeException = { readonly message?: string };

export const InvalidExportTimeException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type PointInTimeRecoveryUnavailableException = {
  readonly message?: string;
};

export const PointInTimeRecoveryUnavailableException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type GetItemInput = {
  readonly TableName: string;
  readonly Key: Key;
  readonly AttributesToGet?: globalThis.ReadonlyArray<string>;
  readonly ConsistentRead?: boolean;
  readonly ReturnConsumedCapacity?: ReturnConsumedCapacity;
  readonly ProjectionExpression?: string;
  readonly ExpressionAttributeNames?: ExpressionAttributeNameMap;
};

export const GetItemInput = Schema.Struct({
  TableName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
  ),
  Key: Key,
  AttributesToGet: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(65535).annotate({
          expected: "a string with at most 65535 code points",
        }),
      ),
    ).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  ConsistentRead: Schema.optionalKey(Schema.Boolean),
  ReturnConsumedCapacity: Schema.optionalKey(ReturnConsumedCapacity),
  ProjectionExpression: Schema.optionalKey(Schema.String),
  ExpressionAttributeNames: Schema.optionalKey(ExpressionAttributeNameMap),
});

export type GetItemOutput = {
  readonly Item?: AttributeMap;
  readonly ConsumedCapacity?: ConsumedCapacity;
};

export const GetItemOutput = Schema.Struct({
  Item: Schema.optionalKey(AttributeMap),
  ConsumedCapacity: Schema.optionalKey(ConsumedCapacity),
});

export type GetResourcePolicyInput = { readonly ResourceArn: string };

export const GetResourcePolicyInput = Schema.Struct({
  ResourceArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(1283).annotate({
      expected: "a string with at most 1283 code points",
    }),
  ),
});

export type GetResourcePolicyOutput = {
  readonly Policy?: string;
  readonly RevisionId?: string;
};

export const GetResourcePolicyOutput = Schema.Struct({
  Policy: Schema.optionalKey(Schema.String),
  RevisionId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    ),
  ),
});

export type ImportTableInput = {
  readonly ClientToken?: string;
  readonly S3BucketSource: S3BucketSource;
  readonly InputFormat: InputFormat;
  readonly InputFormatOptions?: InputFormatOptions;
  readonly InputCompressionType?: InputCompressionType;
  readonly TableCreationParameters: TableCreationParameters;
};

export const ImportTableInput = Schema.Struct({
  ClientToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[^\\$]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[^\\$]+$",
      }),
    ),
  ),
  S3BucketSource: S3BucketSource,
  InputFormat: InputFormat,
  InputFormatOptions: Schema.optionalKey(InputFormatOptions),
  InputCompressionType: Schema.optionalKey(InputCompressionType),
  TableCreationParameters: TableCreationParameters,
});

export type ImportTableOutput = {
  readonly ImportTableDescription: ImportTableDescription;
};

export const ImportTableOutput = Schema.Struct({
  ImportTableDescription: ImportTableDescription,
});

export type ImportConflictException = { readonly message?: string };

export const ImportConflictException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type ListBackupsInput = {
  readonly TableName?: string;
  readonly Limit?: number;
  readonly TimeRangeLowerBound?: number;
  readonly TimeRangeUpperBound?: number;
  readonly ExclusiveStartBackupArn?: string;
  readonly BackupType?: BackupTypeFilter;
};

export const ListBackupsInput = Schema.Struct({
  TableName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  Limit: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
  TimeRangeLowerBound: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  TimeRangeUpperBound: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  ExclusiveStartBackupArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(37).annotate({
        expected: "a string with at least 37 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  BackupType: Schema.optionalKey(BackupTypeFilter),
});

export type ListBackupsOutput = {
  readonly BackupSummaries?: globalThis.ReadonlyArray<BackupSummary>;
  readonly LastEvaluatedBackupArn?: string;
};

export const ListBackupsOutput = Schema.Struct({
  BackupSummaries: Schema.optionalKey(Schema.Array(BackupSummary)),
  LastEvaluatedBackupArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(37).annotate({
        expected: "a string with at least 37 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
});

export type ListContributorInsightsInput = {
  readonly TableName?: string;
  readonly NextToken?: string;
  readonly MaxResults?: number;
};

export const ListContributorInsightsInput = Schema.Struct({
  TableName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
});

export type ListContributorInsightsOutput = {
  readonly ContributorInsightsSummaries?: globalThis.ReadonlyArray<ContributorInsightsSummary>;
  readonly NextToken?: string;
};

export const ListContributorInsightsOutput = Schema.Struct({
  ContributorInsightsSummaries: Schema.optionalKey(
    Schema.Array(ContributorInsightsSummary),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type ListExportsInput = {
  readonly TableArn?: string;
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const ListExportsInput = Schema.Struct({
  TableArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(25).annotate({
          expected: "a value less than or equal to 25",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type ListExportsOutput = {
  readonly ExportSummaries?: globalThis.ReadonlyArray<ExportSummary>;
  readonly NextToken?: string;
};

export const ListExportsOutput = Schema.Struct({
  ExportSummaries: Schema.optionalKey(Schema.Array(ExportSummary)),
  NextToken: Schema.optionalKey(Schema.String),
});

export type ListGlobalTablesInput = {
  readonly ExclusiveStartGlobalTableName?: string;
  readonly Limit?: number;
  readonly RegionName?: string;
};

export const ListGlobalTablesInput = Schema.Struct({
  ExclusiveStartGlobalTableName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9_.-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9_.-]+$",
        }),
      ),
  ),
  Limit: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
  ),
  RegionName: Schema.optionalKey(Schema.String),
});

export type ListGlobalTablesOutput = {
  readonly GlobalTables?: globalThis.ReadonlyArray<GlobalTable>;
  readonly LastEvaluatedGlobalTableName?: string;
};

export const ListGlobalTablesOutput = Schema.Struct({
  GlobalTables: Schema.optionalKey(Schema.Array(GlobalTable)),
  LastEvaluatedGlobalTableName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9_.-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9_.-]+$",
        }),
      ),
  ),
});

export type ListImportsInput = {
  readonly TableArn?: string;
  readonly PageSize?: number;
  readonly NextToken?: string;
};

export const ListImportsInput = Schema.Struct({
  TableArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  PageSize: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(25).annotate({
          expected: "a value less than or equal to 25",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(112).annotate({
        expected: "a string with at least 112 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^([0-9a-f]{16})+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^([0-9a-f]{16})+$",
        }),
      ),
  ),
});

export type ListImportsOutput = {
  readonly ImportSummaryList?: globalThis.ReadonlyArray<ImportSummary>;
  readonly NextToken?: string;
};

export const ListImportsOutput = Schema.Struct({
  ImportSummaryList: Schema.optionalKey(Schema.Array(ImportSummary)),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(112).annotate({
        expected: "a string with at least 112 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^([0-9a-f]{16})+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^([0-9a-f]{16})+$",
        }),
      ),
  ),
});

export type ListTablesInput = {
  readonly ExclusiveStartTableName?: string;
  readonly Limit?: number;
};

export const ListTablesInput = Schema.Struct({
  ExclusiveStartTableName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9_.-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9_.-]+$",
        }),
      ),
  ),
  Limit: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
});

export type ListTablesOutput = {
  readonly TableNames?: globalThis.ReadonlyArray<string>;
  readonly LastEvaluatedTableName?: string;
};

export const ListTablesOutput = Schema.Struct({
  TableNames: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(3).annotate({
          expected: "a string with at least 3 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[a-zA-Z0-9_.-]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[a-zA-Z0-9_.-]+$",
          }),
        ),
    ),
  ),
  LastEvaluatedTableName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9_.-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9_.-]+$",
        }),
      ),
  ),
});

export type ListTagsOfResourceInput = {
  readonly ResourceArn: string;
  readonly NextToken?: string;
};

export const ListTagsOfResourceInput = Schema.Struct({
  ResourceArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(1283).annotate({
      expected: "a string with at most 1283 code points",
    }),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type ListTagsOfResourceOutput = {
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly NextToken?: string;
};

export const ListTagsOfResourceOutput = Schema.Struct({
  Tags: Schema.optionalKey(Schema.Array(Tag)),
  NextToken: Schema.optionalKey(Schema.String),
});

export type PutItemInput = {
  readonly TableName: string;
  readonly Item: PutItemInputAttributeMap;
  readonly Expected?: ExpectedAttributeMap;
  readonly ReturnValues?: ReturnValue;
  readonly ReturnConsumedCapacity?: ReturnConsumedCapacity;
  readonly ReturnItemCollectionMetrics?: ReturnItemCollectionMetrics;
  readonly ConditionalOperator?: ConditionalOperator;
  readonly ConditionExpression?: string;
  readonly ExpressionAttributeNames?: ExpressionAttributeNameMap;
  readonly ExpressionAttributeValues?: ExpressionAttributeValueMap;
  readonly ReturnValuesOnConditionCheckFailure?: ReturnValuesOnConditionCheckFailure;
};

export const PutItemInput = Schema.Struct({
  TableName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
  ),
  Item: PutItemInputAttributeMap,
  Expected: Schema.optionalKey(ExpectedAttributeMap),
  ReturnValues: Schema.optionalKey(ReturnValue),
  ReturnConsumedCapacity: Schema.optionalKey(ReturnConsumedCapacity),
  ReturnItemCollectionMetrics: Schema.optionalKey(ReturnItemCollectionMetrics),
  ConditionalOperator: Schema.optionalKey(ConditionalOperator),
  ConditionExpression: Schema.optionalKey(Schema.String),
  ExpressionAttributeNames: Schema.optionalKey(ExpressionAttributeNameMap),
  ExpressionAttributeValues: Schema.optionalKey(ExpressionAttributeValueMap),
  ReturnValuesOnConditionCheckFailure: Schema.optionalKey(
    ReturnValuesOnConditionCheckFailure,
  ),
});

export type PutItemOutput = {
  readonly Attributes?: AttributeMap;
  readonly ConsumedCapacity?: ConsumedCapacity;
  readonly ItemCollectionMetrics?: ItemCollectionMetrics;
};

export const PutItemOutput = Schema.Struct({
  Attributes: Schema.optionalKey(AttributeMap),
  ConsumedCapacity: Schema.optionalKey(ConsumedCapacity),
  ItemCollectionMetrics: Schema.optionalKey(ItemCollectionMetrics),
});

export type PutResourcePolicyInput = {
  readonly ResourceArn: string;
  readonly Policy: string;
  readonly ExpectedRevisionId?: string;
  readonly ConfirmRemoveSelfResourceAccess?: boolean;
};

export const PutResourcePolicyInput = Schema.Struct({
  ResourceArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(1283).annotate({
      expected: "a string with at most 1283 code points",
    }),
  ),
  Policy: Schema.String,
  ExpectedRevisionId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    ),
  ),
  ConfirmRemoveSelfResourceAccess: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
});

export type PutResourcePolicyOutput = { readonly RevisionId?: string };

export const PutResourcePolicyOutput = Schema.Struct({
  RevisionId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    ),
  ),
});

export type QueryInput = {
  readonly TableName: string;
  readonly IndexName?: string;
  readonly Select?: Select;
  readonly AttributesToGet?: globalThis.ReadonlyArray<string>;
  readonly Limit?: number;
  readonly ConsistentRead?: boolean;
  readonly KeyConditions?: KeyConditions;
  readonly QueryFilter?: FilterConditionMap;
  readonly ConditionalOperator?: ConditionalOperator;
  readonly ScanIndexForward?: boolean;
  readonly ExclusiveStartKey?: Key;
  readonly ReturnConsumedCapacity?: ReturnConsumedCapacity;
  readonly ProjectionExpression?: string;
  readonly FilterExpression?: string;
  readonly KeyConditionExpression?: string;
  readonly ExpressionAttributeNames?: ExpressionAttributeNameMap;
  readonly ExpressionAttributeValues?: ExpressionAttributeValueMap;
};

export const QueryInput = Schema.Struct({
  TableName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
  ),
  IndexName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9_.-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9_.-]+$",
        }),
      ),
  ),
  Select: Schema.optionalKey(Select),
  AttributesToGet: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(65535).annotate({
          expected: "a string with at most 65535 code points",
        }),
      ),
    ).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  Limit: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
  ),
  ConsistentRead: Schema.optionalKey(Schema.Boolean),
  KeyConditions: Schema.optionalKey(KeyConditions),
  QueryFilter: Schema.optionalKey(FilterConditionMap),
  ConditionalOperator: Schema.optionalKey(ConditionalOperator),
  ScanIndexForward: Schema.optionalKey(Schema.Boolean),
  ExclusiveStartKey: Schema.optionalKey(Key),
  ReturnConsumedCapacity: Schema.optionalKey(ReturnConsumedCapacity),
  ProjectionExpression: Schema.optionalKey(Schema.String),
  FilterExpression: Schema.optionalKey(Schema.String),
  KeyConditionExpression: Schema.optionalKey(Schema.String),
  ExpressionAttributeNames: Schema.optionalKey(ExpressionAttributeNameMap),
  ExpressionAttributeValues: Schema.optionalKey(ExpressionAttributeValueMap),
});

export type QueryOutput = {
  readonly Items?: globalThis.ReadonlyArray<AttributeMap>;
  readonly Count?: number;
  readonly ScannedCount?: number;
  readonly LastEvaluatedKey?: Key;
  readonly ConsumedCapacity?: ConsumedCapacity;
};

export const QueryOutput = Schema.Struct({
  Items: Schema.optionalKey(Schema.Array(AttributeMap)),
  Count: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  ScannedCount: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  LastEvaluatedKey: Schema.optionalKey(Key),
  ConsumedCapacity: Schema.optionalKey(ConsumedCapacity),
});

export type RestoreTableFromBackupInput = {
  readonly TargetTableName: string;
  readonly BackupArn: string;
  readonly BillingModeOverride?: BillingMode;
  readonly GlobalSecondaryIndexOverride?: globalThis.ReadonlyArray<GlobalSecondaryIndex>;
  readonly LocalSecondaryIndexOverride?: globalThis.ReadonlyArray<LocalSecondaryIndex>;
  readonly ProvisionedThroughputOverride?: ProvisionedThroughput;
  readonly OnDemandThroughputOverride?: OnDemandThroughput;
  readonly SSESpecificationOverride?: SSESpecification;
  readonly VectorIndexOverride?: globalThis.ReadonlyArray<VectorIndex>;
};

export const RestoreTableFromBackupInput = Schema.Struct({
  TargetTableName: Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9_.-]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9_.-]+$",
      }),
    ),
  BackupArn: Schema.String.check(
    Schema.isMinCodePoints(37).annotate({
      expected: "a string with at least 37 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
  ),
  BillingModeOverride: Schema.optionalKey(BillingMode),
  GlobalSecondaryIndexOverride: Schema.optionalKey(
    Schema.Array(GlobalSecondaryIndex),
  ),
  LocalSecondaryIndexOverride: Schema.optionalKey(
    Schema.Array(LocalSecondaryIndex),
  ),
  ProvisionedThroughputOverride: Schema.optionalKey(ProvisionedThroughput),
  OnDemandThroughputOverride: Schema.optionalKey(OnDemandThroughput),
  SSESpecificationOverride: Schema.optionalKey(SSESpecification),
  VectorIndexOverride: Schema.optionalKey(Schema.Array(VectorIndex)),
});

export type RestoreTableFromBackupOutput = {
  readonly TableDescription?: TableDescription;
};

export const RestoreTableFromBackupOutput = Schema.Struct({
  TableDescription: Schema.optionalKey(TableDescription),
});

export type TableAlreadyExistsException = { readonly message?: string };

export const TableAlreadyExistsException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type RestoreTableToPointInTimeInput = {
  readonly SourceTableArn?: string;
  readonly SourceTableName?: string;
  readonly TargetTableName: string;
  readonly UseLatestRestorableTime?: boolean;
  readonly RestoreDateTime?: number;
  readonly BillingModeOverride?: BillingMode;
  readonly GlobalSecondaryIndexOverride?: globalThis.ReadonlyArray<GlobalSecondaryIndex>;
  readonly LocalSecondaryIndexOverride?: globalThis.ReadonlyArray<LocalSecondaryIndex>;
  readonly ProvisionedThroughputOverride?: ProvisionedThroughput;
  readonly OnDemandThroughputOverride?: OnDemandThroughput;
  readonly SSESpecificationOverride?: SSESpecification;
  readonly VectorIndexOverride?: globalThis.ReadonlyArray<VectorIndex>;
};

export const RestoreTableToPointInTimeInput = Schema.Struct({
  SourceTableArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  SourceTableName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9_.-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9_.-]+$",
        }),
      ),
  ),
  TargetTableName: Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9_.-]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9_.-]+$",
      }),
    ),
  UseLatestRestorableTime: Schema.optionalKey(Schema.Boolean),
  RestoreDateTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  BillingModeOverride: Schema.optionalKey(BillingMode),
  GlobalSecondaryIndexOverride: Schema.optionalKey(
    Schema.Array(GlobalSecondaryIndex),
  ),
  LocalSecondaryIndexOverride: Schema.optionalKey(
    Schema.Array(LocalSecondaryIndex),
  ),
  ProvisionedThroughputOverride: Schema.optionalKey(ProvisionedThroughput),
  OnDemandThroughputOverride: Schema.optionalKey(OnDemandThroughput),
  SSESpecificationOverride: Schema.optionalKey(SSESpecification),
  VectorIndexOverride: Schema.optionalKey(Schema.Array(VectorIndex)),
});

export type RestoreTableToPointInTimeOutput = {
  readonly TableDescription?: TableDescription;
};

export const RestoreTableToPointInTimeOutput = Schema.Struct({
  TableDescription: Schema.optionalKey(TableDescription),
});

export type InvalidRestoreTimeException = { readonly message?: string };

export const InvalidRestoreTimeException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type ScanInput = {
  readonly TableName: string;
  readonly IndexName?: string;
  readonly AttributesToGet?: globalThis.ReadonlyArray<string>;
  readonly Limit?: number;
  readonly Select?: Select;
  readonly ScanFilter?: FilterConditionMap;
  readonly ConditionalOperator?: ConditionalOperator;
  readonly ExclusiveStartKey?: Key;
  readonly ReturnConsumedCapacity?: ReturnConsumedCapacity;
  readonly TotalSegments?: number;
  readonly Segment?: number;
  readonly ProjectionExpression?: string;
  readonly FilterExpression?: string;
  readonly ExpressionAttributeNames?: ExpressionAttributeNameMap;
  readonly ExpressionAttributeValues?: ExpressionAttributeValueMap;
  readonly ConsistentRead?: boolean;
};

export const ScanInput = Schema.Struct({
  TableName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
  ),
  IndexName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9_.-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9_.-]+$",
        }),
      ),
  ),
  AttributesToGet: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(65535).annotate({
          expected: "a string with at most 65535 code points",
        }),
      ),
    ).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  Limit: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
  ),
  Select: Schema.optionalKey(Select),
  ScanFilter: Schema.optionalKey(FilterConditionMap),
  ConditionalOperator: Schema.optionalKey(ConditionalOperator),
  ExclusiveStartKey: Schema.optionalKey(Key),
  ReturnConsumedCapacity: Schema.optionalKey(ReturnConsumedCapacity),
  TotalSegments: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(1000000).annotate({
          expected: "a value less than or equal to 1000000",
        }),
      ),
  ),
  Segment: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(999999).annotate({
          expected: "a value less than or equal to 999999",
        }),
      ),
  ),
  ProjectionExpression: Schema.optionalKey(Schema.String),
  FilterExpression: Schema.optionalKey(Schema.String),
  ExpressionAttributeNames: Schema.optionalKey(ExpressionAttributeNameMap),
  ExpressionAttributeValues: Schema.optionalKey(ExpressionAttributeValueMap),
  ConsistentRead: Schema.optionalKey(Schema.Boolean),
});

export type ScanOutput = {
  readonly Items?: globalThis.ReadonlyArray<AttributeMap>;
  readonly Count?: number;
  readonly ScannedCount?: number;
  readonly LastEvaluatedKey?: Key;
  readonly ConsumedCapacity?: ConsumedCapacity;
};

export const ScanOutput = Schema.Struct({
  Items: Schema.optionalKey(Schema.Array(AttributeMap)),
  Count: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  ScannedCount: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  LastEvaluatedKey: Schema.optionalKey(Key),
  ConsumedCapacity: Schema.optionalKey(ConsumedCapacity),
});

export type SearchVectorsInput = {
  readonly TableName: string;
  readonly IndexName: string;
  readonly ReturnConsumedCapacity?: ReturnConsumedCapacity;
  readonly ExpressionAttributeNames?: ExpressionAttributeNameMap;
  readonly ExpressionAttributeValues?: ExpressionAttributeValueMap;
  readonly ProjectionExpression?: string;
  readonly SearchVector: globalThis.ReadonlyArray<AttributeValue>;
  readonly SearchConditionExpression?: string;
  readonly TopK: number;
};

export const SearchVectorsInput = Schema.Struct({
  TableName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
  ),
  IndexName: Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9_.-]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9_.-]+$",
      }),
    ),
  ReturnConsumedCapacity: Schema.optionalKey(ReturnConsumedCapacity),
  ExpressionAttributeNames: Schema.optionalKey(ExpressionAttributeNameMap),
  ExpressionAttributeValues: Schema.optionalKey(ExpressionAttributeValueMap),
  ProjectionExpression: Schema.optionalKey(Schema.String),
  SearchVector: Schema.Array(AttributeValue)
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(4096).annotate({
        expected: "a value with a length of at most 4096",
      }),
    ),
  SearchConditionExpression: Schema.optionalKey(Schema.String),
  TopK: Schema.Number.annotate({ format: "int32" })
    .check(Schema.isInt().annotate({ expected: "an integer" }))
    .check(
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
});

export type SearchVectorsOutput = {
  readonly ConsumedCapacity?: VectorCapacity;
  readonly SearchResults?: globalThis.ReadonlyArray<SearchResultItem>;
};

export const SearchVectorsOutput = Schema.Struct({
  ConsumedCapacity: Schema.optionalKey(VectorCapacity),
  SearchResults: Schema.optionalKey(Schema.Array(SearchResultItem)),
});

export type TagResourceInput = {
  readonly ResourceArn: string;
  readonly Tags: globalThis.ReadonlyArray<Tag>;
};

export const TagResourceInput = Schema.Struct({
  ResourceArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(1283).annotate({
      expected: "a string with at most 1283 code points",
    }),
  ),
  Tags: Schema.Array(Tag),
});

export type TransactGetItemsInput = {
  readonly TransactItems: globalThis.ReadonlyArray<TransactGetItem>;
  readonly ReturnConsumedCapacity?: ReturnConsumedCapacity;
};

export const TransactGetItemsInput = Schema.Struct({
  TransactItems: Schema.Array(TransactGetItem)
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(100).annotate({
        expected: "a value with a length of at most 100",
      }),
    ),
  ReturnConsumedCapacity: Schema.optionalKey(ReturnConsumedCapacity),
});

export type TransactGetItemsOutput = {
  readonly ConsumedCapacity?: globalThis.ReadonlyArray<ConsumedCapacity>;
  readonly Responses?: globalThis.ReadonlyArray<ItemResponse>;
};

export const TransactGetItemsOutput = Schema.Struct({
  ConsumedCapacity: Schema.optionalKey(Schema.Array(ConsumedCapacity)),
  Responses: Schema.optionalKey(
    Schema.Array(ItemResponse)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
  ),
});

export type TransactWriteItemsInput = {
  readonly TransactItems: globalThis.ReadonlyArray<TransactWriteItem>;
  readonly ReturnConsumedCapacity?: ReturnConsumedCapacity;
  readonly ReturnItemCollectionMetrics?: ReturnItemCollectionMetrics;
  readonly ClientRequestToken?: string;
};

export const TransactWriteItemsInput = Schema.Struct({
  TransactItems: Schema.Array(TransactWriteItem)
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(100).annotate({
        expected: "a value with a length of at most 100",
      }),
    ),
  ReturnConsumedCapacity: Schema.optionalKey(ReturnConsumedCapacity),
  ReturnItemCollectionMetrics: Schema.optionalKey(ReturnItemCollectionMetrics),
  ClientRequestToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(36).annotate({
        expected: "a string with at most 36 code points",
      }),
    ),
  ),
});

export type TransactWriteItemsOutput = {
  readonly ConsumedCapacity?: globalThis.ReadonlyArray<ConsumedCapacity>;
  readonly ItemCollectionMetrics?: ItemCollectionMetricsPerTable;
};

export const TransactWriteItemsOutput = Schema.Struct({
  ConsumedCapacity: Schema.optionalKey(Schema.Array(ConsumedCapacity)),
  ItemCollectionMetrics: Schema.optionalKey(ItemCollectionMetricsPerTable),
});

export type UntagResourceInput = {
  readonly ResourceArn: string;
  readonly TagKeys: globalThis.ReadonlyArray<string>;
};

export const UntagResourceInput = Schema.Struct({
  ResourceArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(1283).annotate({
      expected: "a string with at most 1283 code points",
    }),
  ),
  TagKeys: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    ),
  ),
});

export type UpdateContinuousBackupsInput = {
  readonly TableName: string;
  readonly PointInTimeRecoverySpecification: PointInTimeRecoverySpecification;
};

export const UpdateContinuousBackupsInput = Schema.Struct({
  TableName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
  ),
  PointInTimeRecoverySpecification: PointInTimeRecoverySpecification,
});

export type UpdateContinuousBackupsOutput = {
  readonly ContinuousBackupsDescription?: ContinuousBackupsDescription;
};

export const UpdateContinuousBackupsOutput = Schema.Struct({
  ContinuousBackupsDescription: Schema.optionalKey(
    ContinuousBackupsDescription,
  ),
});

export type UpdateContributorInsightsInput = {
  readonly TableName: string;
  readonly IndexName?: string;
  readonly ContributorInsightsAction: ContributorInsightsAction;
  readonly ContributorInsightsMode?: ContributorInsightsMode;
};

export const UpdateContributorInsightsInput = Schema.Struct({
  TableName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
  ),
  IndexName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9_.-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9_.-]+$",
        }),
      ),
  ),
  ContributorInsightsAction: ContributorInsightsAction,
  ContributorInsightsMode: Schema.optionalKey(ContributorInsightsMode),
});

export type UpdateContributorInsightsOutput = {
  readonly TableName?: string;
  readonly IndexName?: string;
  readonly ContributorInsightsStatus?: ContributorInsightsStatus;
  readonly ContributorInsightsMode?: ContributorInsightsMode;
};

export const UpdateContributorInsightsOutput = Schema.Struct({
  TableName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9_.-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9_.-]+$",
        }),
      ),
  ),
  IndexName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9_.-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9_.-]+$",
        }),
      ),
  ),
  ContributorInsightsStatus: Schema.optionalKey(ContributorInsightsStatus),
  ContributorInsightsMode: Schema.optionalKey(ContributorInsightsMode),
});

export type UpdateGlobalTableInput = {
  readonly GlobalTableName: string;
  readonly ReplicaUpdates: globalThis.ReadonlyArray<ReplicaUpdate>;
};

export const UpdateGlobalTableInput = Schema.Struct({
  GlobalTableName: Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9_.-]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9_.-]+$",
      }),
    ),
  ReplicaUpdates: Schema.Array(ReplicaUpdate),
});

export type UpdateGlobalTableOutput = {
  readonly GlobalTableDescription?: GlobalTableDescription;
};

export const UpdateGlobalTableOutput = Schema.Struct({
  GlobalTableDescription: Schema.optionalKey(GlobalTableDescription),
});

export type ReplicaAlreadyExistsException = { readonly message?: string };

export const ReplicaAlreadyExistsException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type ReplicaNotFoundException = { readonly message?: string };

export const ReplicaNotFoundException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type UpdateGlobalTableSettingsInput = {
  readonly GlobalTableName: string;
  readonly GlobalTableBillingMode?: BillingMode;
  readonly GlobalTableProvisionedWriteCapacityUnits?: number;
  readonly GlobalTableProvisionedWriteCapacityAutoScalingSettingsUpdate?: AutoScalingSettingsUpdate;
  readonly GlobalTableGlobalSecondaryIndexSettingsUpdate?: globalThis.ReadonlyArray<GlobalTableGlobalSecondaryIndexSettingsUpdate>;
  readonly ReplicaSettingsUpdate?: globalThis.ReadonlyArray<ReplicaSettingsUpdate>;
};

export const UpdateGlobalTableSettingsInput = Schema.Struct({
  GlobalTableName: Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9_.-]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9_.-]+$",
      }),
    ),
  GlobalTableBillingMode: Schema.optionalKey(BillingMode),
  GlobalTableProvisionedWriteCapacityUnits: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
  ),
  GlobalTableProvisionedWriteCapacityAutoScalingSettingsUpdate:
    Schema.optionalKey(AutoScalingSettingsUpdate),
  GlobalTableGlobalSecondaryIndexSettingsUpdate: Schema.optionalKey(
    Schema.Array(GlobalTableGlobalSecondaryIndexSettingsUpdate)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(20).annotate({
          expected: "a value with a length of at most 20",
        }),
      ),
  ),
  ReplicaSettingsUpdate: Schema.optionalKey(
    Schema.Array(ReplicaSettingsUpdate)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
});

export type UpdateGlobalTableSettingsOutput = {
  readonly GlobalTableName?: string;
  readonly ReplicaSettings?: globalThis.ReadonlyArray<ReplicaSettingsDescription>;
};

export const UpdateGlobalTableSettingsOutput = Schema.Struct({
  GlobalTableName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9_.-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9_.-]+$",
        }),
      ),
  ),
  ReplicaSettings: Schema.optionalKey(Schema.Array(ReplicaSettingsDescription)),
});

export type IndexNotFoundException = { readonly message?: string };

export const IndexNotFoundException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type UpdateItemInput = {
  readonly TableName: string;
  readonly Key: Key;
  readonly AttributeUpdates?: AttributeUpdates;
  readonly Expected?: ExpectedAttributeMap;
  readonly ConditionalOperator?: ConditionalOperator;
  readonly ReturnValues?: ReturnValue;
  readonly ReturnConsumedCapacity?: ReturnConsumedCapacity;
  readonly ReturnItemCollectionMetrics?: ReturnItemCollectionMetrics;
  readonly UpdateExpression?: string;
  readonly ConditionExpression?: string;
  readonly ExpressionAttributeNames?: ExpressionAttributeNameMap;
  readonly ExpressionAttributeValues?: ExpressionAttributeValueMap;
  readonly ReturnValuesOnConditionCheckFailure?: ReturnValuesOnConditionCheckFailure;
};

export const UpdateItemInput = Schema.Struct({
  TableName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
  ),
  Key: Key,
  AttributeUpdates: Schema.optionalKey(AttributeUpdates),
  Expected: Schema.optionalKey(ExpectedAttributeMap),
  ConditionalOperator: Schema.optionalKey(ConditionalOperator),
  ReturnValues: Schema.optionalKey(ReturnValue),
  ReturnConsumedCapacity: Schema.optionalKey(ReturnConsumedCapacity),
  ReturnItemCollectionMetrics: Schema.optionalKey(ReturnItemCollectionMetrics),
  UpdateExpression: Schema.optionalKey(Schema.String),
  ConditionExpression: Schema.optionalKey(Schema.String),
  ExpressionAttributeNames: Schema.optionalKey(ExpressionAttributeNameMap),
  ExpressionAttributeValues: Schema.optionalKey(ExpressionAttributeValueMap),
  ReturnValuesOnConditionCheckFailure: Schema.optionalKey(
    ReturnValuesOnConditionCheckFailure,
  ),
});

export type UpdateItemOutput = {
  readonly Attributes?: AttributeMap;
  readonly ConsumedCapacity?: ConsumedCapacity;
  readonly ItemCollectionMetrics?: ItemCollectionMetrics;
};

export const UpdateItemOutput = Schema.Struct({
  Attributes: Schema.optionalKey(AttributeMap),
  ConsumedCapacity: Schema.optionalKey(ConsumedCapacity),
  ItemCollectionMetrics: Schema.optionalKey(ItemCollectionMetrics),
});

export type UpdateKinesisStreamingDestinationInput = {
  readonly TableName: string;
  readonly StreamArn: string;
  readonly UpdateKinesisStreamingConfiguration?: UpdateKinesisStreamingConfiguration;
};

export const UpdateKinesisStreamingDestinationInput = Schema.Struct({
  TableName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
  ),
  StreamArn: Schema.String.check(
    Schema.isMinCodePoints(37).annotate({
      expected: "a string with at least 37 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
  ),
  UpdateKinesisStreamingConfiguration: Schema.optionalKey(
    UpdateKinesisStreamingConfiguration,
  ),
});

export type UpdateKinesisStreamingDestinationOutput = {
  readonly TableName?: string;
  readonly StreamArn?: string;
  readonly DestinationStatus?: DestinationStatus;
  readonly UpdateKinesisStreamingConfiguration?: UpdateKinesisStreamingConfiguration;
};

export const UpdateKinesisStreamingDestinationOutput = Schema.Struct({
  TableName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9_.-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9_.-]+$",
        }),
      ),
  ),
  StreamArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(37).annotate({
        expected: "a string with at least 37 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  DestinationStatus: Schema.optionalKey(DestinationStatus),
  UpdateKinesisStreamingConfiguration: Schema.optionalKey(
    UpdateKinesisStreamingConfiguration,
  ),
});

export type UpdateTableInput = {
  readonly AttributeDefinitions?: globalThis.ReadonlyArray<AttributeDefinition>;
  readonly TableName: string;
  readonly BillingMode?: BillingMode;
  readonly ProvisionedThroughput?: ProvisionedThroughput;
  readonly GlobalSecondaryIndexUpdates?: globalThis.ReadonlyArray<GlobalSecondaryIndexUpdate>;
  readonly StreamSpecification?: StreamSpecification;
  readonly SSESpecification?: SSESpecification;
  readonly ReplicaUpdates?: globalThis.ReadonlyArray<ReplicationGroupUpdate>;
  readonly TableClass?: TableClass;
  readonly DeletionProtectionEnabled?: boolean;
  readonly MultiRegionConsistency?: MultiRegionConsistency;
  readonly GlobalTableWitnessUpdates?: globalThis.ReadonlyArray<GlobalTableWitnessGroupUpdate>;
  readonly OnDemandThroughput?: OnDemandThroughput;
  readonly WarmThroughput?: WarmThroughput;
  readonly GlobalTableSettingsReplicationMode?: GlobalTableSettingsReplicationMode;
  readonly DisassociationProtectionEnabled?: boolean;
  readonly VectorIndexUpdates?: globalThis.ReadonlyArray<VectorIndexUpdate>;
};

export const UpdateTableInput = Schema.Struct({
  AttributeDefinitions: Schema.optionalKey(Schema.Array(AttributeDefinition)),
  TableName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
  ),
  BillingMode: Schema.optionalKey(BillingMode),
  ProvisionedThroughput: Schema.optionalKey(ProvisionedThroughput),
  GlobalSecondaryIndexUpdates: Schema.optionalKey(
    Schema.Array(GlobalSecondaryIndexUpdate),
  ),
  StreamSpecification: Schema.optionalKey(StreamSpecification),
  SSESpecification: Schema.optionalKey(SSESpecification),
  ReplicaUpdates: Schema.optionalKey(
    Schema.Array(ReplicationGroupUpdate).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  TableClass: Schema.optionalKey(TableClass),
  DeletionProtectionEnabled: Schema.optionalKey(Schema.Boolean),
  MultiRegionConsistency: Schema.optionalKey(MultiRegionConsistency),
  GlobalTableWitnessUpdates: Schema.optionalKey(
    Schema.Array(GlobalTableWitnessGroupUpdate)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
  ),
  OnDemandThroughput: Schema.optionalKey(OnDemandThroughput),
  WarmThroughput: Schema.optionalKey(WarmThroughput),
  GlobalTableSettingsReplicationMode: Schema.optionalKey(
    GlobalTableSettingsReplicationMode,
  ),
  DisassociationProtectionEnabled: Schema.optionalKey(Schema.Boolean),
  VectorIndexUpdates: Schema.optionalKey(Schema.Array(VectorIndexUpdate)),
});

export type UpdateTableOutput = {
  readonly TableDescription?: TableDescription;
};

export const UpdateTableOutput = Schema.Struct({
  TableDescription: Schema.optionalKey(TableDescription),
});

export type UpdateTableReplicaAutoScalingInput = {
  readonly GlobalSecondaryIndexUpdates?: globalThis.ReadonlyArray<GlobalSecondaryIndexAutoScalingUpdate>;
  readonly TableName: string;
  readonly ProvisionedWriteCapacityAutoScalingUpdate?: AutoScalingSettingsUpdate;
  readonly ReplicaUpdates?: globalThis.ReadonlyArray<ReplicaAutoScalingUpdate>;
};

export const UpdateTableReplicaAutoScalingInput = Schema.Struct({
  GlobalSecondaryIndexUpdates: Schema.optionalKey(
    Schema.Array(GlobalSecondaryIndexAutoScalingUpdate).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  TableName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
  ),
  ProvisionedWriteCapacityAutoScalingUpdate: Schema.optionalKey(
    AutoScalingSettingsUpdate,
  ),
  ReplicaUpdates: Schema.optionalKey(
    Schema.Array(ReplicaAutoScalingUpdate).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
});

export type UpdateTableReplicaAutoScalingOutput = {
  readonly TableAutoScalingDescription?: TableAutoScalingDescription;
};

export const UpdateTableReplicaAutoScalingOutput = Schema.Struct({
  TableAutoScalingDescription: Schema.optionalKey(TableAutoScalingDescription),
});

export type UpdateTimeToLiveInput = {
  readonly TableName: string;
  readonly TimeToLiveSpecification: TimeToLiveSpecification;
};

export const UpdateTimeToLiveInput = Schema.Struct({
  TableName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
  ),
  TimeToLiveSpecification: TimeToLiveSpecification,
});

export type UpdateTimeToLiveOutput = {
  readonly TimeToLiveSpecification?: TimeToLiveSpecification;
};

export const UpdateTimeToLiveOutput = Schema.Struct({
  TimeToLiveSpecification: Schema.optionalKey(TimeToLiveSpecification),
});
