// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.

import { AwsClient } from "@nomoss/aws";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws/http-operation";
import type { AwsServiceDefinition } from "@nomoss/aws/model";
import * as Fx from "effect";
import { Schema } from "effect";
import { HttpApiSchema } from "effect/http-api";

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

export const dynamoDbService: AwsServiceDefinition = {
  service: "com.amazonaws.dynamodb#DynamoDB_20120810",
  version: "2012-08-10",
  protocol: "awsJson1_0",
  signingName: "dynamodb",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://dynamodb.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://dynamodb.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://dynamodb.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://dynamodb.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://dynamodb.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://dynamodb.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws"],
        url: "https://dynamodb-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://dynamodb.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://dynamodb-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://dynamodb-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://dynamodb-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://dynamodb-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://dynamodb-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://dynamodb.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://dynamodb.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://dynamodb.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://dynamodb.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://dynamodb.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://dynamodb.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://dynamodb-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://dynamodb-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://dynamodb-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://dynamodb-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://dynamodb-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://dynamodb-fips.{region}.api.amazonwebservices.eu",
      },
    ],
    custom: [
      {
        locations: [
          "aws",
          "aws-us-gov",
          "aws-cn",
          "aws-iso",
          "aws-iso-b",
          "aws-iso-f",
          "aws-eusc",
        ],
        url: "{url}",
      },
    ],
  },
};

const dynamoDbErrors = {
  RequestLimitExceeded: {
    name: "RequestLimitExceeded",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: RequestLimitExceeded,
  },
  ThrottlingException: {
    name: "ThrottlingException",
    code: "Throttling",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ThrottlingException,
  },
  InternalServerError: {
    name: "InternalServerError",
    fault: "server",
    httpStatus: 500,
    retryable: null,
    schema: InternalServerError,
  },
  ProvisionedThroughputExceededException: {
    name: "ProvisionedThroughputExceededException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ProvisionedThroughputExceededException,
  },
  ResourceNotFoundException: {
    name: "ResourceNotFoundException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ResourceNotFoundException,
  },
  InvalidEndpointException: {
    name: "InvalidEndpointException",
    fault: "client",
    httpStatus: 421,
    retryable: null,
    schema: InvalidEndpointException,
  },
  ItemCollectionSizeLimitExceededException: {
    name: "ItemCollectionSizeLimitExceededException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ItemCollectionSizeLimitExceededException,
  },
  ReplicatedWriteConflictException: {
    name: "ReplicatedWriteConflictException",
    fault: "client",
    httpStatus: 400,
    retryable: {},
    schema: ReplicatedWriteConflictException,
  },
  BackupInUseException: {
    name: "BackupInUseException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: BackupInUseException,
  },
  ContinuousBackupsUnavailableException: {
    name: "ContinuousBackupsUnavailableException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ContinuousBackupsUnavailableException,
  },
  LimitExceededException: {
    name: "LimitExceededException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: LimitExceededException,
  },
  TableInUseException: {
    name: "TableInUseException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: TableInUseException,
  },
  TableNotFoundException: {
    name: "TableNotFoundException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: TableNotFoundException,
  },
  GlobalTableAlreadyExistsException: {
    name: "GlobalTableAlreadyExistsException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: GlobalTableAlreadyExistsException,
  },
  ResourceInUseException: {
    name: "ResourceInUseException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ResourceInUseException,
  },
  BackupNotFoundException: {
    name: "BackupNotFoundException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: BackupNotFoundException,
  },
  ConditionalCheckFailedException: {
    name: "ConditionalCheckFailedException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ConditionalCheckFailedException,
  },
  TransactionConflictException: {
    name: "TransactionConflictException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: TransactionConflictException,
  },
  PolicyNotFoundException: {
    name: "PolicyNotFoundException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: PolicyNotFoundException,
  },
  ExportNotFoundException: {
    name: "ExportNotFoundException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ExportNotFoundException,
  },
  GlobalTableNotFoundException: {
    name: "GlobalTableNotFoundException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: GlobalTableNotFoundException,
  },
  ImportNotFoundException: {
    name: "ImportNotFoundException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ImportNotFoundException,
  },
  DuplicateItemException: {
    name: "DuplicateItemException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: DuplicateItemException,
  },
  IdempotentParameterMismatchException: {
    name: "IdempotentParameterMismatchException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: IdempotentParameterMismatchException,
  },
  TransactionCanceledException: {
    name: "TransactionCanceledException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: TransactionCanceledException,
  },
  TransactionInProgressException: {
    name: "TransactionInProgressException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: TransactionInProgressException,
  },
  ExportConflictException: {
    name: "ExportConflictException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ExportConflictException,
  },
  InvalidExportTimeException: {
    name: "InvalidExportTimeException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidExportTimeException,
  },
  PointInTimeRecoveryUnavailableException: {
    name: "PointInTimeRecoveryUnavailableException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: PointInTimeRecoveryUnavailableException,
  },
  ImportConflictException: {
    name: "ImportConflictException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ImportConflictException,
  },
  TableAlreadyExistsException: {
    name: "TableAlreadyExistsException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: TableAlreadyExistsException,
  },
  InvalidRestoreTimeException: {
    name: "InvalidRestoreTimeException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidRestoreTimeException,
  },
  ReplicaAlreadyExistsException: {
    name: "ReplicaAlreadyExistsException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ReplicaAlreadyExistsException,
  },
  ReplicaNotFoundException: {
    name: "ReplicaNotFoundException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ReplicaNotFoundException,
  },
  IndexNotFoundException: {
    name: "IndexNotFoundException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: IndexNotFoundException,
  },
};

const batchExecuteStatementOperation = {
  name: "BatchExecuteStatement",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.BatchExecuteStatement",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: BatchExecuteStatementInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: BatchExecuteStatementInput,
  output: BatchExecuteStatementOutput,
  errors: [
    dynamoDbErrors.RequestLimitExceeded,
    dynamoDbErrors.ThrottlingException,
    dynamoDbErrors.InternalServerError,
  ],
} as const;

const batchGetItemOperation = {
  name: "BatchGetItem",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.BatchGetItem",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: BatchGetItemInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: BatchGetItemInput,
  output: BatchGetItemOutput,
  errors: [
    dynamoDbErrors.ProvisionedThroughputExceededException,
    dynamoDbErrors.RequestLimitExceeded,
    dynamoDbErrors.ResourceNotFoundException,
    dynamoDbErrors.ThrottlingException,
    dynamoDbErrors.InvalidEndpointException,
    dynamoDbErrors.InternalServerError,
  ],
} as const;

const batchWriteItemOperation = {
  name: "BatchWriteItem",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.BatchWriteItem",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: BatchWriteItemInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: BatchWriteItemInput,
  output: BatchWriteItemOutput,
  errors: [
    dynamoDbErrors.ItemCollectionSizeLimitExceededException,
    dynamoDbErrors.ProvisionedThroughputExceededException,
    dynamoDbErrors.ReplicatedWriteConflictException,
    dynamoDbErrors.RequestLimitExceeded,
    dynamoDbErrors.ResourceNotFoundException,
    dynamoDbErrors.ThrottlingException,
    dynamoDbErrors.InvalidEndpointException,
    dynamoDbErrors.InternalServerError,
  ],
} as const;

const createBackupOperation = {
  name: "CreateBackup",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.CreateBackup",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: CreateBackupInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: CreateBackupInput,
  output: CreateBackupOutput,
  errors: [
    dynamoDbErrors.BackupInUseException,
    dynamoDbErrors.ContinuousBackupsUnavailableException,
    dynamoDbErrors.LimitExceededException,
    dynamoDbErrors.TableInUseException,
    dynamoDbErrors.TableNotFoundException,
    dynamoDbErrors.InvalidEndpointException,
    dynamoDbErrors.InternalServerError,
  ],
} as const;

const createGlobalTableOperation = {
  name: "CreateGlobalTable",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.CreateGlobalTable",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: CreateGlobalTableInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: CreateGlobalTableInput,
  output: CreateGlobalTableOutput,
  errors: [
    dynamoDbErrors.GlobalTableAlreadyExistsException,
    dynamoDbErrors.LimitExceededException,
    dynamoDbErrors.TableNotFoundException,
    dynamoDbErrors.InvalidEndpointException,
    dynamoDbErrors.InternalServerError,
  ],
} as const;

const createTableOperation = {
  name: "CreateTable",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.CreateTable",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: CreateTableInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: CreateTableInput,
  output: CreateTableOutput,
  errors: [
    dynamoDbErrors.LimitExceededException,
    dynamoDbErrors.ResourceInUseException,
    dynamoDbErrors.InvalidEndpointException,
    dynamoDbErrors.InternalServerError,
  ],
} as const;

const deleteBackupOperation = {
  name: "DeleteBackup",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.DeleteBackup",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteBackupInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: DeleteBackupInput,
  output: DeleteBackupOutput,
  errors: [
    dynamoDbErrors.BackupInUseException,
    dynamoDbErrors.BackupNotFoundException,
    dynamoDbErrors.LimitExceededException,
    dynamoDbErrors.InvalidEndpointException,
    dynamoDbErrors.InternalServerError,
  ],
} as const;

const deleteItemOperation = {
  name: "DeleteItem",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.DeleteItem",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteItemInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: DeleteItemInput,
  output: DeleteItemOutput,
  errors: [
    dynamoDbErrors.ConditionalCheckFailedException,
    dynamoDbErrors.ItemCollectionSizeLimitExceededException,
    dynamoDbErrors.ProvisionedThroughputExceededException,
    dynamoDbErrors.ReplicatedWriteConflictException,
    dynamoDbErrors.RequestLimitExceeded,
    dynamoDbErrors.ResourceNotFoundException,
    dynamoDbErrors.ThrottlingException,
    dynamoDbErrors.TransactionConflictException,
    dynamoDbErrors.InvalidEndpointException,
    dynamoDbErrors.InternalServerError,
  ],
} as const;

const deleteResourcePolicyOperation = {
  name: "DeleteResourcePolicy",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.DeleteResourcePolicy",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteResourcePolicyInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: DeleteResourcePolicyInput,
  output: DeleteResourcePolicyOutput,
  errors: [
    dynamoDbErrors.LimitExceededException,
    dynamoDbErrors.PolicyNotFoundException,
    dynamoDbErrors.ResourceInUseException,
    dynamoDbErrors.ResourceNotFoundException,
    dynamoDbErrors.InvalidEndpointException,
    dynamoDbErrors.InternalServerError,
  ],
} as const;

const deleteTableOperation = {
  name: "DeleteTable",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.DeleteTable",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteTableInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: DeleteTableInput,
  output: DeleteTableOutput,
  errors: [
    dynamoDbErrors.LimitExceededException,
    dynamoDbErrors.ResourceInUseException,
    dynamoDbErrors.ResourceNotFoundException,
    dynamoDbErrors.InvalidEndpointException,
    dynamoDbErrors.InternalServerError,
  ],
} as const;

const describeBackupOperation = {
  name: "DescribeBackup",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.DescribeBackup",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeBackupInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: DescribeBackupInput,
  output: DescribeBackupOutput,
  errors: [
    dynamoDbErrors.BackupNotFoundException,
    dynamoDbErrors.InvalidEndpointException,
    dynamoDbErrors.InternalServerError,
  ],
} as const;

const describeContinuousBackupsOperation = {
  name: "DescribeContinuousBackups",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.DescribeContinuousBackups",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeContinuousBackupsInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: DescribeContinuousBackupsInput,
  output: DescribeContinuousBackupsOutput,
  errors: [
    dynamoDbErrors.TableNotFoundException,
    dynamoDbErrors.InvalidEndpointException,
    dynamoDbErrors.InternalServerError,
  ],
} as const;

const describeContributorInsightsOperation = {
  name: "DescribeContributorInsights",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.DescribeContributorInsights",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeContributorInsightsInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: DescribeContributorInsightsInput,
  output: DescribeContributorInsightsOutput,
  errors: [
    dynamoDbErrors.ResourceNotFoundException,
    dynamoDbErrors.InternalServerError,
  ],
} as const;

const describeEndpointsOperation = {
  name: "DescribeEndpoints",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.DescribeEndpoints",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeEndpointsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: DescribeEndpointsRequest,
  output: DescribeEndpointsResponse,
  errors: [],
} as const;

const describeExportOperation = {
  name: "DescribeExport",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.DescribeExport",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeExportInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: DescribeExportInput,
  output: DescribeExportOutput,
  errors: [
    dynamoDbErrors.ExportNotFoundException,
    dynamoDbErrors.LimitExceededException,
    dynamoDbErrors.InternalServerError,
  ],
} as const;

const describeGlobalTableOperation = {
  name: "DescribeGlobalTable",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.DescribeGlobalTable",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeGlobalTableInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: DescribeGlobalTableInput,
  output: DescribeGlobalTableOutput,
  errors: [
    dynamoDbErrors.GlobalTableNotFoundException,
    dynamoDbErrors.InvalidEndpointException,
    dynamoDbErrors.InternalServerError,
  ],
} as const;

const describeGlobalTableSettingsOperation = {
  name: "DescribeGlobalTableSettings",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.DescribeGlobalTableSettings",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeGlobalTableSettingsInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: DescribeGlobalTableSettingsInput,
  output: DescribeGlobalTableSettingsOutput,
  errors: [
    dynamoDbErrors.GlobalTableNotFoundException,
    dynamoDbErrors.InvalidEndpointException,
    dynamoDbErrors.InternalServerError,
  ],
} as const;

const describeImportOperation = {
  name: "DescribeImport",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.DescribeImport",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeImportInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: DescribeImportInput,
  output: DescribeImportOutput,
  errors: [dynamoDbErrors.ImportNotFoundException],
} as const;

const describeKinesisStreamingDestinationOperation = {
  name: "DescribeKinesisStreamingDestination",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.DescribeKinesisStreamingDestination",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeKinesisStreamingDestinationInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: DescribeKinesisStreamingDestinationInput,
  output: DescribeKinesisStreamingDestinationOutput,
  errors: [
    dynamoDbErrors.ResourceNotFoundException,
    dynamoDbErrors.InvalidEndpointException,
    dynamoDbErrors.InternalServerError,
  ],
} as const;

const describeLimitsOperation = {
  name: "DescribeLimits",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.DescribeLimits",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeLimitsInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: DescribeLimitsInput,
  output: DescribeLimitsOutput,
  errors: [
    dynamoDbErrors.InvalidEndpointException,
    dynamoDbErrors.InternalServerError,
  ],
} as const;

const describeTableOperation = {
  name: "DescribeTable",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.DescribeTable",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeTableInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: DescribeTableInput,
  output: DescribeTableOutput,
  errors: [
    dynamoDbErrors.ResourceNotFoundException,
    dynamoDbErrors.InvalidEndpointException,
    dynamoDbErrors.InternalServerError,
  ],
} as const;

const describeTableReplicaAutoScalingOperation = {
  name: "DescribeTableReplicaAutoScaling",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.DescribeTableReplicaAutoScaling",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeTableReplicaAutoScalingInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: DescribeTableReplicaAutoScalingInput,
  output: DescribeTableReplicaAutoScalingOutput,
  errors: [
    dynamoDbErrors.ResourceNotFoundException,
    dynamoDbErrors.InternalServerError,
  ],
} as const;

const describeTimeToLiveOperation = {
  name: "DescribeTimeToLive",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.DescribeTimeToLive",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeTimeToLiveInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: DescribeTimeToLiveInput,
  output: DescribeTimeToLiveOutput,
  errors: [
    dynamoDbErrors.ResourceNotFoundException,
    dynamoDbErrors.InvalidEndpointException,
    dynamoDbErrors.InternalServerError,
  ],
} as const;

const disableKinesisStreamingDestinationOperation = {
  name: "DisableKinesisStreamingDestination",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.DisableKinesisStreamingDestination",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: KinesisStreamingDestinationInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: KinesisStreamingDestinationInput,
  output: KinesisStreamingDestinationOutput,
  errors: [
    dynamoDbErrors.LimitExceededException,
    dynamoDbErrors.ResourceInUseException,
    dynamoDbErrors.ResourceNotFoundException,
    dynamoDbErrors.InvalidEndpointException,
    dynamoDbErrors.InternalServerError,
  ],
} as const;

const enableKinesisStreamingDestinationOperation = {
  name: "EnableKinesisStreamingDestination",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.EnableKinesisStreamingDestination",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: KinesisStreamingDestinationInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: KinesisStreamingDestinationInput,
  output: KinesisStreamingDestinationOutput,
  errors: [
    dynamoDbErrors.LimitExceededException,
    dynamoDbErrors.ResourceInUseException,
    dynamoDbErrors.ResourceNotFoundException,
    dynamoDbErrors.InvalidEndpointException,
    dynamoDbErrors.InternalServerError,
  ],
} as const;

const executeStatementOperation = {
  name: "ExecuteStatement",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.ExecuteStatement",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: ExecuteStatementInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: ExecuteStatementInput,
  output: ExecuteStatementOutput,
  errors: [
    dynamoDbErrors.ConditionalCheckFailedException,
    dynamoDbErrors.DuplicateItemException,
    dynamoDbErrors.ItemCollectionSizeLimitExceededException,
    dynamoDbErrors.ProvisionedThroughputExceededException,
    dynamoDbErrors.RequestLimitExceeded,
    dynamoDbErrors.ResourceNotFoundException,
    dynamoDbErrors.ThrottlingException,
    dynamoDbErrors.TransactionConflictException,
    dynamoDbErrors.InternalServerError,
  ],
} as const;

const executeTransactionOperation = {
  name: "ExecuteTransaction",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.ExecuteTransaction",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: ["ClientRequestToken"],
  pagination: {},
  requestFields: {
    payload: ExecuteTransactionInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: ExecuteTransactionInput,
  output: ExecuteTransactionOutput,
  errors: [
    dynamoDbErrors.IdempotentParameterMismatchException,
    dynamoDbErrors.ProvisionedThroughputExceededException,
    dynamoDbErrors.RequestLimitExceeded,
    dynamoDbErrors.ResourceNotFoundException,
    dynamoDbErrors.ThrottlingException,
    dynamoDbErrors.TransactionCanceledException,
    dynamoDbErrors.TransactionInProgressException,
    dynamoDbErrors.InternalServerError,
  ],
} as const;

const exportTableToPointInTimeOperation = {
  name: "ExportTableToPointInTime",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.ExportTableToPointInTime",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: ["ClientToken"],
  pagination: {},
  requestFields: {
    payload: ExportTableToPointInTimeInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: ExportTableToPointInTimeInput,
  output: ExportTableToPointInTimeOutput,
  errors: [
    dynamoDbErrors.ExportConflictException,
    dynamoDbErrors.InvalidExportTimeException,
    dynamoDbErrors.LimitExceededException,
    dynamoDbErrors.PointInTimeRecoveryUnavailableException,
    dynamoDbErrors.TableNotFoundException,
    dynamoDbErrors.InternalServerError,
  ],
} as const;

const getItemOperation = {
  name: "GetItem",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.GetItem",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetItemInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: GetItemInput,
  output: GetItemOutput,
  errors: [
    dynamoDbErrors.ProvisionedThroughputExceededException,
    dynamoDbErrors.RequestLimitExceeded,
    dynamoDbErrors.ResourceNotFoundException,
    dynamoDbErrors.ThrottlingException,
    dynamoDbErrors.InvalidEndpointException,
    dynamoDbErrors.InternalServerError,
  ],
} as const;

const getResourcePolicyOperation = {
  name: "GetResourcePolicy",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.GetResourcePolicy",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetResourcePolicyInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: GetResourcePolicyInput,
  output: GetResourcePolicyOutput,
  errors: [
    dynamoDbErrors.PolicyNotFoundException,
    dynamoDbErrors.ResourceNotFoundException,
    dynamoDbErrors.InvalidEndpointException,
    dynamoDbErrors.InternalServerError,
  ],
} as const;

const importTableOperation = {
  name: "ImportTable",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.ImportTable",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: ["ClientToken"],
  pagination: {},
  requestFields: {
    payload: ImportTableInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: ImportTableInput,
  output: ImportTableOutput,
  errors: [
    dynamoDbErrors.ImportConflictException,
    dynamoDbErrors.LimitExceededException,
    dynamoDbErrors.ResourceInUseException,
  ],
} as const;

const listBackupsOperation = {
  name: "ListBackups",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.ListBackups",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: ListBackupsInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: ListBackupsInput,
  output: ListBackupsOutput,
  errors: [
    dynamoDbErrors.InvalidEndpointException,
    dynamoDbErrors.InternalServerError,
  ],
} as const;

const listContributorInsightsOperation = {
  name: "ListContributorInsights",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.ListContributorInsights",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    pageSize: "MaxResults",
  },
  requestFields: {
    payload: ListContributorInsightsInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: ListContributorInsightsInput,
  output: ListContributorInsightsOutput,
  errors: [
    dynamoDbErrors.ResourceNotFoundException,
    dynamoDbErrors.InternalServerError,
  ],
} as const;

const listExportsOperation = {
  name: "ListExports",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.ListExports",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    pageSize: "MaxResults",
  },
  requestFields: {
    payload: ListExportsInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: ListExportsInput,
  output: ListExportsOutput,
  errors: [
    dynamoDbErrors.LimitExceededException,
    dynamoDbErrors.InternalServerError,
  ],
} as const;

const listGlobalTablesOperation = {
  name: "ListGlobalTables",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.ListGlobalTables",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: ListGlobalTablesInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: ListGlobalTablesInput,
  output: ListGlobalTablesOutput,
  errors: [
    dynamoDbErrors.InvalidEndpointException,
    dynamoDbErrors.InternalServerError,
  ],
} as const;

const listImportsOperation = {
  name: "ListImports",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.ListImports",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    pageSize: "PageSize",
  },
  requestFields: {
    payload: ListImportsInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: ListImportsInput,
  output: ListImportsOutput,
  errors: [dynamoDbErrors.LimitExceededException],
} as const;

const listTablesOperation = {
  name: "ListTables",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.ListTables",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "ExclusiveStartTableName",
    outputToken: "LastEvaluatedTableName",
    items: "TableNames",
    pageSize: "Limit",
  },
  requestFields: {
    payload: ListTablesInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: ListTablesInput,
  output: ListTablesOutput,
  errors: [
    dynamoDbErrors.InvalidEndpointException,
    dynamoDbErrors.InternalServerError,
  ],
} as const;

const listTagsOfResourceOperation = {
  name: "ListTagsOfResource",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.ListTagsOfResource",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: ListTagsOfResourceInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: ListTagsOfResourceInput,
  output: ListTagsOfResourceOutput,
  errors: [
    dynamoDbErrors.ResourceNotFoundException,
    dynamoDbErrors.InvalidEndpointException,
    dynamoDbErrors.InternalServerError,
  ],
} as const;

const putItemOperation = {
  name: "PutItem",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.PutItem",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: PutItemInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: PutItemInput,
  output: PutItemOutput,
  errors: [
    dynamoDbErrors.ConditionalCheckFailedException,
    dynamoDbErrors.ItemCollectionSizeLimitExceededException,
    dynamoDbErrors.ProvisionedThroughputExceededException,
    dynamoDbErrors.ReplicatedWriteConflictException,
    dynamoDbErrors.RequestLimitExceeded,
    dynamoDbErrors.ResourceNotFoundException,
    dynamoDbErrors.ThrottlingException,
    dynamoDbErrors.TransactionConflictException,
    dynamoDbErrors.InvalidEndpointException,
    dynamoDbErrors.InternalServerError,
  ],
} as const;

const putResourcePolicyOperation = {
  name: "PutResourcePolicy",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.PutResourcePolicy",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: PutResourcePolicyInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: PutResourcePolicyInput,
  output: PutResourcePolicyOutput,
  errors: [
    dynamoDbErrors.LimitExceededException,
    dynamoDbErrors.PolicyNotFoundException,
    dynamoDbErrors.ResourceInUseException,
    dynamoDbErrors.ResourceNotFoundException,
    dynamoDbErrors.InvalidEndpointException,
    dynamoDbErrors.InternalServerError,
  ],
} as const;

const queryOperation = {
  name: "Query",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.Query",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "ExclusiveStartKey",
    outputToken: "LastEvaluatedKey",
    items: "Items",
    pageSize: "Limit",
  },
  requestFields: {
    payload: QueryInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: QueryInput,
  output: QueryOutput,
  errors: [
    dynamoDbErrors.ProvisionedThroughputExceededException,
    dynamoDbErrors.RequestLimitExceeded,
    dynamoDbErrors.ResourceNotFoundException,
    dynamoDbErrors.ThrottlingException,
    dynamoDbErrors.InvalidEndpointException,
    dynamoDbErrors.InternalServerError,
  ],
} as const;

const restoreTableFromBackupOperation = {
  name: "RestoreTableFromBackup",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.RestoreTableFromBackup",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: RestoreTableFromBackupInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: RestoreTableFromBackupInput,
  output: RestoreTableFromBackupOutput,
  errors: [
    dynamoDbErrors.BackupInUseException,
    dynamoDbErrors.BackupNotFoundException,
    dynamoDbErrors.LimitExceededException,
    dynamoDbErrors.TableAlreadyExistsException,
    dynamoDbErrors.TableInUseException,
    dynamoDbErrors.InvalidEndpointException,
    dynamoDbErrors.InternalServerError,
  ],
} as const;

const restoreTableToPointInTimeOperation = {
  name: "RestoreTableToPointInTime",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.RestoreTableToPointInTime",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: RestoreTableToPointInTimeInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: RestoreTableToPointInTimeInput,
  output: RestoreTableToPointInTimeOutput,
  errors: [
    dynamoDbErrors.InvalidRestoreTimeException,
    dynamoDbErrors.LimitExceededException,
    dynamoDbErrors.PointInTimeRecoveryUnavailableException,
    dynamoDbErrors.TableAlreadyExistsException,
    dynamoDbErrors.TableInUseException,
    dynamoDbErrors.TableNotFoundException,
    dynamoDbErrors.InvalidEndpointException,
    dynamoDbErrors.InternalServerError,
  ],
} as const;

const scanOperation = {
  name: "Scan",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.Scan",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "ExclusiveStartKey",
    outputToken: "LastEvaluatedKey",
    items: "Items",
    pageSize: "Limit",
  },
  requestFields: {
    payload: ScanInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: ScanInput,
  output: ScanOutput,
  errors: [
    dynamoDbErrors.ProvisionedThroughputExceededException,
    dynamoDbErrors.RequestLimitExceeded,
    dynamoDbErrors.ResourceNotFoundException,
    dynamoDbErrors.ThrottlingException,
    dynamoDbErrors.InvalidEndpointException,
    dynamoDbErrors.InternalServerError,
  ],
} as const;

const searchVectorsOperation = {
  name: "SearchVectors",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.SearchVectors",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: SearchVectorsInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: SearchVectorsInput,
  output: SearchVectorsOutput,
  errors: [
    dynamoDbErrors.RequestLimitExceeded,
    dynamoDbErrors.ResourceNotFoundException,
    dynamoDbErrors.ThrottlingException,
    dynamoDbErrors.InternalServerError,
  ],
} as const;

const tagResourceOperation = {
  name: "TagResource",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.TagResource",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: TagResourceInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: TagResourceInput,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
  errors: [
    dynamoDbErrors.LimitExceededException,
    dynamoDbErrors.ResourceInUseException,
    dynamoDbErrors.ResourceNotFoundException,
    dynamoDbErrors.InvalidEndpointException,
    dynamoDbErrors.InternalServerError,
  ],
} as const;

const transactGetItemsOperation = {
  name: "TransactGetItems",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.TransactGetItems",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: TransactGetItemsInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: TransactGetItemsInput,
  output: TransactGetItemsOutput,
  errors: [
    dynamoDbErrors.ProvisionedThroughputExceededException,
    dynamoDbErrors.RequestLimitExceeded,
    dynamoDbErrors.ResourceNotFoundException,
    dynamoDbErrors.ThrottlingException,
    dynamoDbErrors.TransactionCanceledException,
    dynamoDbErrors.InvalidEndpointException,
    dynamoDbErrors.InternalServerError,
  ],
} as const;

const transactWriteItemsOperation = {
  name: "TransactWriteItems",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.TransactWriteItems",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: ["ClientRequestToken"],
  pagination: {},
  requestFields: {
    payload: TransactWriteItemsInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: TransactWriteItemsInput,
  output: TransactWriteItemsOutput,
  errors: [
    dynamoDbErrors.IdempotentParameterMismatchException,
    dynamoDbErrors.ProvisionedThroughputExceededException,
    dynamoDbErrors.RequestLimitExceeded,
    dynamoDbErrors.ResourceNotFoundException,
    dynamoDbErrors.ThrottlingException,
    dynamoDbErrors.TransactionCanceledException,
    dynamoDbErrors.TransactionInProgressException,
    dynamoDbErrors.InvalidEndpointException,
    dynamoDbErrors.InternalServerError,
  ],
} as const;

const untagResourceOperation = {
  name: "UntagResource",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.UntagResource",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UntagResourceInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: UntagResourceInput,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
  errors: [
    dynamoDbErrors.LimitExceededException,
    dynamoDbErrors.ResourceInUseException,
    dynamoDbErrors.ResourceNotFoundException,
    dynamoDbErrors.InvalidEndpointException,
    dynamoDbErrors.InternalServerError,
  ],
} as const;

const updateContinuousBackupsOperation = {
  name: "UpdateContinuousBackups",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.UpdateContinuousBackups",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UpdateContinuousBackupsInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: UpdateContinuousBackupsInput,
  output: UpdateContinuousBackupsOutput,
  errors: [
    dynamoDbErrors.ContinuousBackupsUnavailableException,
    dynamoDbErrors.TableNotFoundException,
    dynamoDbErrors.InvalidEndpointException,
    dynamoDbErrors.InternalServerError,
  ],
} as const;

const updateContributorInsightsOperation = {
  name: "UpdateContributorInsights",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.UpdateContributorInsights",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UpdateContributorInsightsInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: UpdateContributorInsightsInput,
  output: UpdateContributorInsightsOutput,
  errors: [
    dynamoDbErrors.ResourceNotFoundException,
    dynamoDbErrors.InternalServerError,
  ],
} as const;

const updateGlobalTableOperation = {
  name: "UpdateGlobalTable",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.UpdateGlobalTable",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UpdateGlobalTableInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: UpdateGlobalTableInput,
  output: UpdateGlobalTableOutput,
  errors: [
    dynamoDbErrors.GlobalTableNotFoundException,
    dynamoDbErrors.ReplicaAlreadyExistsException,
    dynamoDbErrors.ReplicaNotFoundException,
    dynamoDbErrors.TableNotFoundException,
    dynamoDbErrors.InvalidEndpointException,
    dynamoDbErrors.InternalServerError,
  ],
} as const;

const updateGlobalTableSettingsOperation = {
  name: "UpdateGlobalTableSettings",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.UpdateGlobalTableSettings",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UpdateGlobalTableSettingsInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: UpdateGlobalTableSettingsInput,
  output: UpdateGlobalTableSettingsOutput,
  errors: [
    dynamoDbErrors.GlobalTableNotFoundException,
    dynamoDbErrors.IndexNotFoundException,
    dynamoDbErrors.LimitExceededException,
    dynamoDbErrors.ReplicaNotFoundException,
    dynamoDbErrors.ResourceInUseException,
    dynamoDbErrors.InvalidEndpointException,
    dynamoDbErrors.InternalServerError,
  ],
} as const;

const updateItemOperation = {
  name: "UpdateItem",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.UpdateItem",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UpdateItemInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: UpdateItemInput,
  output: UpdateItemOutput,
  errors: [
    dynamoDbErrors.ConditionalCheckFailedException,
    dynamoDbErrors.ItemCollectionSizeLimitExceededException,
    dynamoDbErrors.ProvisionedThroughputExceededException,
    dynamoDbErrors.ReplicatedWriteConflictException,
    dynamoDbErrors.RequestLimitExceeded,
    dynamoDbErrors.ResourceNotFoundException,
    dynamoDbErrors.ThrottlingException,
    dynamoDbErrors.TransactionConflictException,
    dynamoDbErrors.InvalidEndpointException,
    dynamoDbErrors.InternalServerError,
  ],
} as const;

const updateKinesisStreamingDestinationOperation = {
  name: "UpdateKinesisStreamingDestination",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.UpdateKinesisStreamingDestination",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UpdateKinesisStreamingDestinationInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: UpdateKinesisStreamingDestinationInput,
  output: UpdateKinesisStreamingDestinationOutput,
  errors: [
    dynamoDbErrors.LimitExceededException,
    dynamoDbErrors.ResourceInUseException,
    dynamoDbErrors.ResourceNotFoundException,
    dynamoDbErrors.InvalidEndpointException,
    dynamoDbErrors.InternalServerError,
  ],
} as const;

const updateTableOperation = {
  name: "UpdateTable",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.UpdateTable",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UpdateTableInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: UpdateTableInput,
  output: UpdateTableOutput,
  errors: [
    dynamoDbErrors.LimitExceededException,
    dynamoDbErrors.ResourceInUseException,
    dynamoDbErrors.ResourceNotFoundException,
    dynamoDbErrors.InvalidEndpointException,
    dynamoDbErrors.InternalServerError,
  ],
} as const;

const updateTableReplicaAutoScalingOperation = {
  name: "UpdateTableReplicaAutoScaling",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.UpdateTableReplicaAutoScaling",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UpdateTableReplicaAutoScalingInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: UpdateTableReplicaAutoScalingInput,
  output: UpdateTableReplicaAutoScalingOutput,
  errors: [
    dynamoDbErrors.LimitExceededException,
    dynamoDbErrors.ResourceInUseException,
    dynamoDbErrors.ResourceNotFoundException,
    dynamoDbErrors.InternalServerError,
  ],
} as const;

const updateTimeToLiveOperation = {
  name: "UpdateTimeToLive",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "DynamoDB_20120810.UpdateTimeToLive",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UpdateTimeToLiveInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: UpdateTimeToLiveInput,
  output: UpdateTimeToLiveOutput,
  errors: [
    dynamoDbErrors.LimitExceededException,
    dynamoDbErrors.ResourceInUseException,
    dynamoDbErrors.ResourceNotFoundException,
    dynamoDbErrors.InvalidEndpointException,
    dynamoDbErrors.InternalServerError,
  ],
} as const;

/** The makeDynamoDBClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeDynamoDBClient = Fx.Effect.map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(dynamoDbService);
  const bindOperationPages = aws.bindOperationPages(dynamoDbService);
  return {
    /** This operation allows you to perform batch reads or writes on data stored in DynamoDB, using PartiQL. Each read statement in a BatchExecuteStatement must specify an equality condition on all key attributes. This enforces that each SELECT statement in a batch returns at most a single item. For more information, see Running batch operations with PartiQL for DynamoDB . */
    batchExecuteStatement: bindOperation(batchExecuteStatementOperation),
    /** The BatchGetItem operation returns the attributes of one or more items from one or more tables. You identify requested items by primary key. */
    batchGetItem: bindOperation(batchGetItemOperation),
    /** The BatchWriteItem operation puts or deletes multiple items in one or more tables. A single call to BatchWriteItem can transmit up to 16MB of data over the network, consisting of up to 25 item put or delete operations. While individual items can be up to 400 KB once stored, it's important to note that an item's representation might be greater than 400KB while being sent in DynamoDB's JSON format for the API call. For more details on this distinction, see Naming Rules and Data Types. */
    batchWriteItem: bindOperation(batchWriteItemOperation),
    /** Creates a backup for an existing table. */
    createBackup: bindOperation(createBackupOperation),
    /** Creates a global table from an existing table. A global table creates a replication relationship between two or more DynamoDB tables with the same table name in the provided Regions. */
    createGlobalTable: bindOperation(createGlobalTableOperation),
    /** The CreateTable operation adds a new table to your account. In an Amazon Web Services account, table names must be unique within each Region. That is, you can have two tables with same name if you create the tables in different Regions. */
    createTable: bindOperation(createTableOperation),
    /** Deletes an existing backup of a table. */
    deleteBackup: bindOperation(deleteBackupOperation),
    /** Deletes a single item in a table by primary key. You can perform a conditional delete operation that deletes the item if it exists, or if it has an expected attribute value. */
    deleteItem: bindOperation(deleteItemOperation),
    /** Deletes the resource-based policy attached to the resource, which can be a table or stream. */
    deleteResourcePolicy: bindOperation(deleteResourcePolicyOperation),
    /** The DeleteTable operation deletes a table and all of its items. After a DeleteTable request, the specified table is in the DELETING state until DynamoDB completes the deletion. If the table is in the ACTIVE state, you can delete it. If a table is in CREATING or UPDATING states, then DynamoDB returns a ResourceInUseException. If the specified table does not exist, DynamoDB returns a ResourceNotFoundException. If table is already in the DELETING state, no error is returned. */
    deleteTable: bindOperation(deleteTableOperation),
    /** Describes an existing backup of a table. */
    describeBackup: bindOperation(describeBackupOperation),
    /** Checks the status of continuous backups and point in time recovery on the specified table. Continuous backups are ENABLED on all tables at table creation. If point in time recovery is enabled, PointInTimeRecoveryStatus will be set to ENABLED. */
    describeContinuousBackups: bindOperation(
      describeContinuousBackupsOperation,
    ),
    /** Returns information about contributor insights for a given table or global secondary index. */
    describeContributorInsights: bindOperation(
      describeContributorInsightsOperation,
    ),
    /** Returns the regional endpoint information. For more information on policy permissions, please see Internetwork traffic privacy. */
    describeEndpoints: bindOperation(describeEndpointsOperation),
    /** Describes an existing table export. */
    describeExport: bindOperation(describeExportOperation),
    /** Returns information about the specified global table. */
    describeGlobalTable: bindOperation(describeGlobalTableOperation),
    /** Describes Region-specific settings for a global table. */
    describeGlobalTableSettings: bindOperation(
      describeGlobalTableSettingsOperation,
    ),
    /** Represents the properties of the import. */
    describeImport: bindOperation(describeImportOperation),
    /** Returns information about the status of Kinesis streaming. */
    describeKinesisStreamingDestination: bindOperation(
      describeKinesisStreamingDestinationOperation,
    ),
    /** Returns the current provisioned-capacity quotas for your Amazon Web Services account in a Region, both for the Region as a whole and for any one DynamoDB table that you create there. */
    describeLimits: bindOperation(describeLimitsOperation),
    /** Returns information about the table, including the current status of the table, when it was created, the primary key schema, and any indexes on the table. */
    describeTable: bindOperation(describeTableOperation),
    /** Describes auto scaling settings across replicas of the global table at once. */
    describeTableReplicaAutoScaling: bindOperation(
      describeTableReplicaAutoScalingOperation,
    ),
    /** Gives a description of the Time to Live (TTL) status on the specified table. */
    describeTimeToLive: bindOperation(describeTimeToLiveOperation),
    /** Stops replication from the DynamoDB table to the Kinesis data stream. This is done without deleting either of the resources. */
    disableKinesisStreamingDestination: bindOperation(
      disableKinesisStreamingDestinationOperation,
    ),
    /** Starts table data replication to the specified Kinesis data stream at a timestamp chosen during the enable workflow. If this operation doesn't return results immediately, use DescribeKinesisStreamingDestination to check if streaming to the Kinesis data stream is ACTIVE. */
    enableKinesisStreamingDestination: bindOperation(
      enableKinesisStreamingDestinationOperation,
    ),
    /** This operation allows you to perform reads and singleton writes on data stored in DynamoDB, using PartiQL. */
    executeStatement: bindOperation(executeStatementOperation),
    /** This operation allows you to perform transactional reads or writes on data stored in DynamoDB, using PartiQL. */
    executeTransaction: bindOperation(executeTransactionOperation),
    /** Exports table data to an S3 bucket. The table must have point in time recovery enabled, and you can export data from any time within the point in time recovery window. */
    exportTableToPointInTime: bindOperation(exportTableToPointInTimeOperation),
    /** The GetItem operation returns a set of attributes for the item with the given primary key. If there is no matching item, GetItem does not return any data and there will be no Item element in the response. */
    getItem: bindOperation(getItemOperation),
    /** Returns the resource-based policy document attached to the resource, which can be a table or stream, in JSON format. */
    getResourcePolicy: bindOperation(getResourcePolicyOperation),
    /** Imports table data from an S3 bucket. */
    importTable: bindOperation(importTableOperation),
    /** List DynamoDB backups that are associated with an Amazon Web Services account and weren't made with Amazon Web Services Backup. To list these backups for a given table, specify TableName. ListBackups returns a paginated list of results with at most 1 MB worth of items in a page. You can also specify a maximum number of entries to be returned in a page. */
    listBackups: bindOperation(listBackupsOperation),
    /** Returns a list of ContributorInsightsSummary for a table and all its global secondary indexes. This call returns one page. Use listContributorInsightsPages to read subsequent pages. */
    listContributorInsights: bindOperation(listContributorInsightsOperation),
    /** Lists completed exports within the past 90 days, in reverse alphanumeric order of ExportArn. This call returns one page. Use listExportsPages to read subsequent pages. */
    listExports: bindOperation(listExportsOperation),
    /** Lists all global tables that have a replica in the specified Region. */
    listGlobalTables: bindOperation(listGlobalTablesOperation),
    /** Lists completed imports within the past 90 days. This call returns one page. Use listImportsPages to read subsequent pages. */
    listImports: bindOperation(listImportsOperation),
    /** Returns an array of table names associated with the current account and endpoint. The output from ListTables is paginated, with each page returning a maximum of 100 table names. This call returns one page. Use listTablesPages to read subsequent pages. */
    listTables: bindOperation(listTablesOperation),
    /** List all tags on an Amazon DynamoDB resource. You can call ListTagsOfResource up to 10 times per second, per account. */
    listTagsOfResource: bindOperation(listTagsOfResourceOperation),
    /** Creates a new item, or replaces an old item with a new item. If an item that has the same primary key as the new item already exists in the specified table, the new item completely replaces the existing item. You can perform a conditional put operation (add a new item if one with the specified primary key doesn't exist), or replace an existing item if it has certain attribute values. You can return the item's attribute values in the same operation, using the ReturnValues parameter. */
    putItem: bindOperation(putItemOperation),
    /** Attaches a resource-based policy document to the resource, which can be a table or stream. When you attach a resource-based policy using this API, the policy application is eventually consistent . */
    putResourcePolicy: bindOperation(putResourcePolicyOperation),
    /** You must provide the name of the partition key attribute and a single value for that attribute. Query returns all items with that partition key value. Optionally, you can provide a sort key attribute and use a comparison operator to refine the search results. This call returns one page. Use queryPages to read subsequent pages. */
    query: bindOperation(queryOperation),
    /** Creates a new table from an existing backup. Any number of users can execute up to 50 concurrent restores (any type of restore) in a given account. */
    restoreTableFromBackup: bindOperation(restoreTableFromBackupOperation),
    /** Restores the specified table to the specified point in time within EarliestRestorableDateTime and LatestRestorableDateTime. You can restore your table to any point in time in the last 35 days. You can set the recovery period to any value between 1 and 35 days. Any number of users can execute up to 50 concurrent restores (any type of restore) in a given account. */
    restoreTableToPointInTime: bindOperation(
      restoreTableToPointInTimeOperation,
    ),
    /** The Scan operation returns one or more items and item attributes by accessing every item in a table or a secondary index. To have DynamoDB return fewer items, you can provide a FilterExpression operation. This call returns one page. Use scanPages to read subsequent pages. */
    scan: bindOperation(scanOperation),
    /** Performs a vector similarity search on a vector index associated with an Amazon DynamoDB table, and returns the most similar items sorted by similarity score based on the distance function configured for the index. */
    searchVectors: bindOperation(searchVectorsOperation),
    /** Associate a set of tags with an Amazon DynamoDB resource. You can then activate these user-defined tags so that they appear on the Billing and Cost Management console for cost allocation tracking. You can call TagResource up to five times per second, per account. Success means AWS accepted the request. */
    tagResource: bindOperation(tagResourceOperation),
    /** TransactGetItems is a synchronous operation that atomically retrieves multiple items from one or more tables (but not from indexes) in a single account and Region. A TransactGetItems call can contain up to 100 TransactGetItem objects, each of which contains a Get structure that specifies an item to retrieve from a table in the account and Region. A call to TransactGetItems cannot retrieve items from tables in more than one Amazon Web Services account or Region. The aggregate size of the items in the transaction cannot exceed 4 MB. */
    transactGetItems: bindOperation(transactGetItemsOperation),
    /** TransactWriteItems is a synchronous write operation that groups up to 100 action requests. These actions can target items in different tables, but not in different Amazon Web Services accounts or Regions, and no two actions can target the same item. For example, you cannot both ConditionCheck and Update the same item. The aggregate size of the items in the transaction cannot exceed 4 MB. */
    transactWriteItems: bindOperation(transactWriteItemsOperation),
    /** Removes the association of tags from an Amazon DynamoDB resource. You can call UntagResource up to five times per second, per account. Success means AWS accepted the request. */
    untagResource: bindOperation(untagResourceOperation),
    /** UpdateContinuousBackups enables or disables point in time recovery for the specified table. A successful UpdateContinuousBackups call returns the current ContinuousBackupsDescription. Continuous backups are ENABLED on all tables at table creation. If point in time recovery is enabled, PointInTimeRecoveryStatus will be set to ENABLED. */
    updateContinuousBackups: bindOperation(updateContinuousBackupsOperation),
    /** Updates the status for contributor insights for a specific table or index. CloudWatch Contributor Insights for DynamoDB graphs display the partition key and (if applicable) sort key of frequently accessed items and frequently throttled items in plaintext. If you require the use of Amazon Web Services Key Management Service (KMS) to encrypt this table’s partition key and sort key data with an Amazon Web Services managed key or customer managed key, you should not enable CloudWatch Contributor Insights for DynamoDB for this table. */
    updateContributorInsights: bindOperation(
      updateContributorInsightsOperation,
    ),
    /** Adds or removes replicas in the specified global table. The global table must already exist to be able to use this operation. Any replica to be added must be empty, have the same name as the global table, have the same key schema, have DynamoDB Streams enabled, and have the same provisioned and maximum write capacity units. */
    updateGlobalTable: bindOperation(updateGlobalTableOperation),
    /** Updates settings for a global table. */
    updateGlobalTableSettings: bindOperation(
      updateGlobalTableSettingsOperation,
    ),
    /** Edits an existing item's attributes, or adds a new item to the table if it does not already exist. You can put, delete, or add attribute values. You can also perform a conditional update on an existing item (insert a new attribute name-value pair if it doesn't exist, or replace an existing name-value pair if it has certain expected attribute values). */
    updateItem: bindOperation(updateItemOperation),
    /** The command to update the Kinesis stream destination. */
    updateKinesisStreamingDestination: bindOperation(
      updateKinesisStreamingDestinationOperation,
    ),
    /** Modifies the provisioned throughput settings, global secondary indexes, DynamoDB Streams settings, or global table replica settings for a given table. */
    updateTable: bindOperation(updateTableOperation),
    /** Updates auto scaling settings on your global tables at once. */
    updateTableReplicaAutoScaling: bindOperation(
      updateTableReplicaAutoScalingOperation,
    ),
    /** The UpdateTimeToLive method enables or disables Time to Live (TTL) for the specified table. A successful UpdateTimeToLive call returns the current TimeToLiveSpecification. It can take up to one hour for the change to fully process. Any additional UpdateTimeToLive calls for the same table during this one hour duration result in a ValidationException. */
    updateTimeToLive: bindOperation(updateTimeToLiveOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listContributorInsightsPages: bindOperationPages(
      listContributorInsightsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listExportsPages: bindOperationPages(listExportsOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listImportsPages: bindOperationPages(listImportsOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listTablesPages: bindOperationPages(listTablesOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    queryPages: bindOperationPages(queryOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    scanPages: bindOperationPages(scanOperation),
  };
});
