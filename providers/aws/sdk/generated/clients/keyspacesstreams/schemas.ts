// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  type Codec as Schema_Codec,
  isFinite as Schema_isFinite,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isInt as Schema_isInt,
  isLessThanOrEqualTo as Schema_isLessThanOrEqualTo,
  isMaxCodePoints as Schema_isMaxCodePoints,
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
  suspend as Schema_suspend,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[a-zA-Z0-9][a-zA-Z0-9_]{0,47}$", "u"),
  ),
);

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(Schema_String),
  }),
);

export type AccessDeniedException = {
  readonly message?: typeof Schema_String.Type;
};

export const ResourceNotFoundException = AccessDeniedException;

export type ResourceNotFoundException = {
  readonly message?: typeof Schema_String.Type;
};

export const ThrottlingException = AccessDeniedException;

export type ThrottlingException = {
  readonly message?: typeof Schema_String.Type;
};

export const InternalServerException = AccessDeniedException;

export type InternalServerException = {
  readonly message?: typeof Schema_String.Type;
};

export const ShardIterator = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(4096).annotate({ identifier: "ShardIterator" }),
  ),
);

export type ShardIterator = typeof Schema_String.Type;

export const ValidationExceptionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("InvalidFormat"),
    Schema_Literal("TrimmedDataAccess"),
    Schema_Literal("ExpiredIterator"),
    Schema_Literal("ExpiredNextToken"),
  ]).annotate({ identifier: "ValidationExceptionType" }),
);

export type ValidationExceptionType =
  | "InvalidFormat"
  | "TrimmedDataAccess"
  | "ExpiredIterator"
  | "ExpiredNextToken";

export const StreamArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(37),
    Schema_isMaxCodePoints(1024).annotate({ identifier: "StreamArn" }),
  ),
);

export type StreamArn = typeof Schema_String.Type;

export const ShardId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(28),
    Schema_isMaxCodePoints(65).annotate({ identifier: "ShardId" }),
  ),
);

export type ShardId = typeof Schema_String.Type;

export const ShardIteratorType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("TRIM_HORIZON"),
    Schema_Literal("LATEST"),
    Schema_Literal("AT_SEQUENCE_NUMBER"),
    Schema_Literal("AFTER_SEQUENCE_NUMBER"),
  ]).annotate({ identifier: "ShardIteratorType" }),
);

export type ShardIteratorType =
  | "TRIM_HORIZON"
  | "LATEST"
  | "AT_SEQUENCE_NUMBER"
  | "AFTER_SEQUENCE_NUMBER";

export const SequenceNumber = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(21),
    Schema_isMaxCodePoints(48).annotate({ identifier: "SequenceNumber" }),
  ),
);

export type SequenceNumber = typeof Schema_String.Type;

export const ShardIdToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(80),
    Schema_isMaxCodePoints(3000).annotate({ identifier: "ShardIdToken" }),
  ),
);

export type ShardIdToken = typeof Schema_String.Type;

export const StreamStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ENABLING"),
    Schema_Literal("ENABLED"),
    Schema_Literal("DISABLING"),
    Schema_Literal("DISABLED"),
  ]).annotate({ identifier: "StreamStatus" }),
);

export type StreamStatus = "ENABLING" | "ENABLED" | "DISABLING" | "DISABLED";

export const StreamViewType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("NEW_IMAGE"),
    Schema_Literal("OLD_IMAGE"),
    Schema_Literal("NEW_AND_OLD_IMAGES"),
    Schema_Literal("KEYS_ONLY"),
  ]).annotate({ identifier: "StreamViewType" }),
);

export type StreamViewType =
  | "NEW_IMAGE"
  | "OLD_IMAGE"
  | "NEW_AND_OLD_IMAGES"
  | "KEYS_ONLY";

export const KeyspaceName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(48),
    schemaPattern.annotate({ identifier: "KeyspaceName" }),
  ),
);

export type KeyspaceName = typeof Schema_String.Type;

export const TableName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(48),
    schemaPattern.annotate({ identifier: "TableName" }),
  ),
);

export type TableName = typeof Schema_String.Type;

export const StreamArnToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(80),
    Schema_isMaxCodePoints(3000).annotate({ identifier: "StreamArnToken" }),
  ),
);

export type StreamArnToken = typeof Schema_String.Type;

export const OriginType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("USER"),
    Schema_Literal("REPLICATION"),
    Schema_Literal("TTL"),
  ]).annotate({ identifier: "OriginType" }),
);

export type OriginType = "USER" | "REPLICATION" | "TTL";

export const IteratorPosition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("AT_TIP"),
    Schema_Literal("BEHIND_TIP"),
  ]).annotate({ identifier: "IteratorPosition" }),
);

export type IteratorPosition = "AT_TIP" | "BEHIND_TIP";

export const ShardFilterType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("CHILD_SHARDS").annotate({ identifier: "ShardFilterType" }),
);

export type ShardFilterType = "CHILD_SHARDS";

export const KeyspacesMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    expirationTime: Schema_optionalKey(Schema_String),
    writeTime: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "KeyspacesMetadata" }),
);

export type KeyspacesMetadata = {
  readonly expirationTime?: typeof Schema_String.Type;
  readonly writeTime?: typeof Schema_String.Type;
};

export const GetRecordsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    shardIterator: ShardIterator,
    maxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
  }),
);

export type GetRecordsInput = {
  readonly shardIterator: ShardIterator;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const GetShardIteratorOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    shardIterator: Schema_optionalKey(ShardIterator),
  }),
);

export type GetShardIteratorOutput = {
  readonly shardIterator?: ShardIterator;
};

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(Schema_String),
    errorCode: Schema_optionalKey(ValidationExceptionType),
  }),
);

export type ValidationException = {
  readonly message?: typeof Schema_String.Type;
  readonly errorCode?: ValidationExceptionType;
};

export const GetShardIteratorInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    streamArn: StreamArn,
    shardId: ShardId,
    shardIteratorType: ShardIteratorType,
    sequenceNumber: Schema_optionalKey(SequenceNumber),
  }),
);

export type GetShardIteratorInput = {
  readonly streamArn: StreamArn;
  readonly shardId: ShardId;
  readonly shardIteratorType: ShardIteratorType;
  readonly sequenceNumber?: SequenceNumber;
};

export const SequenceNumberRange = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    startingSequenceNumber: Schema_optionalKey(SequenceNumber),
    endingSequenceNumber: Schema_optionalKey(SequenceNumber),
  }).annotate({ identifier: "SequenceNumberRange" }),
);

export type SequenceNumberRange = {
  readonly startingSequenceNumber?: SequenceNumber;
  readonly endingSequenceNumber?: SequenceNumber;
};

export const Stream = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    streamArn: StreamArn,
    keyspaceName: KeyspaceName,
    tableName: TableName,
    streamLabel: Schema_String,
  }).annotate({ identifier: "Stream" }),
);

export type Stream = {
  readonly streamArn: StreamArn;
  readonly keyspaceName: KeyspaceName;
  readonly tableName: TableName;
  readonly streamLabel: typeof Schema_String.Type;
};

export const ListStreamsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    keyspaceName: Schema_optionalKey(KeyspaceName),
    tableName: Schema_optionalKey(TableName),
    maxResults: Schema_optionalKey(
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
    nextToken: Schema_optionalKey(StreamArnToken),
  }),
);

export type ListStreamsInput = {
  readonly keyspaceName?: KeyspaceName;
  readonly tableName?: TableName;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: StreamArnToken;
};

export const IteratorDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    iteratorPosition: Schema_optionalKey(IteratorPosition),
  }).annotate({ identifier: "IteratorDescription" }),
);

export type IteratorDescription = {
  readonly iteratorPosition?: IteratorPosition;
};

export const ShardFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: Schema_optionalKey(ShardFilterType),
    shardId: Schema_optionalKey(ShardId),
  }).annotate({ identifier: "ShardFilter" }),
);

export type ShardFilter = {
  readonly type?: ShardFilterType;
  readonly shardId?: ShardId;
};

export const KeyspacesCell = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    value: Schema_optionalKey(
      Schema_suspend(
        (): Schema_Codec<KeyspacesCellValue> => KeyspacesCellValue,
      ),
    ),
    metadata: Schema_optionalKey(KeyspacesMetadata),
  }).annotate({ identifier: "KeyspacesCell" }),
);

export type KeyspacesCell = {
  readonly value?: KeyspacesCellValue;
  readonly metadata?: KeyspacesMetadata;
};

export const KeyspacesCellMapDefinition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    key: Schema_optionalKey(
      Schema_suspend(
        (): Schema_Codec<KeyspacesCellValue> => KeyspacesCellValue,
      ),
    ),
    value: Schema_optionalKey(
      Schema_suspend(
        (): Schema_Codec<KeyspacesCellValue> => KeyspacesCellValue,
      ),
    ),
    metadata: Schema_optionalKey(KeyspacesMetadata),
  }).annotate({ identifier: "KeyspacesCellMapDefinition" }),
);

export type KeyspacesCellMapDefinition = {
  readonly key?: KeyspacesCellValue;
  readonly value?: KeyspacesCellValue;
  readonly metadata?: KeyspacesMetadata;
};

export const Shard = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    shardId: Schema_optionalKey(ShardId),
    sequenceNumberRange: Schema_optionalKey(SequenceNumberRange),
    parentShardIds: Schema_optionalKey(Schema_Array(ShardId)),
  }).annotate({ identifier: "Shard" }),
);

export type Shard = {
  readonly shardId?: ShardId;
  readonly sequenceNumberRange?: SequenceNumberRange;
  readonly parentShardIds?: ReadonlyArray<ShardId>;
};

export const ListStreamsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    streams: Schema_optionalKey(Schema_Array(Stream)),
    nextToken: Schema_optionalKey(StreamArnToken),
  }),
);

export type ListStreamsOutput = {
  readonly streams?: ReadonlyArray<Stream>;
  readonly nextToken?: StreamArnToken;
};

export const GetStreamInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    streamArn: StreamArn,
    maxResults: Schema_optionalKey(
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
    shardFilter: Schema_optionalKey(ShardFilter),
    nextToken: Schema_optionalKey(ShardIdToken),
  }),
);

export type GetStreamInput = {
  readonly streamArn: StreamArn;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly shardFilter?: ShardFilter;
  readonly nextToken?: ShardIdToken;
};

export const KeyspacesCells = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, KeyspacesCell).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "KeyspacesCells",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type KeyspacesCells = Readonly<
  Record<typeof Schema_String.Type, KeyspacesCell>
>;

export const KeyspacesUdtMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, KeyspacesCell).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "KeyspacesUdtMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type KeyspacesUdtMap = Readonly<
  Record<typeof Schema_String.Type, KeyspacesCell>
>;

export const GetStreamOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    streamArn: StreamArn,
    streamLabel: Schema_String,
    streamStatus: StreamStatus,
    streamViewType: StreamViewType,
    creationRequestDateTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    keyspaceName: KeyspaceName,
    tableName: TableName,
    shards: Schema_optionalKey(Schema_Array(Shard)),
    nextToken: Schema_optionalKey(ShardIdToken),
  }),
);

export type GetStreamOutput = {
  readonly streamArn: StreamArn;
  readonly streamLabel: typeof Schema_String.Type;
  readonly streamStatus: StreamStatus;
  readonly streamViewType: StreamViewType;
  readonly creationRequestDateTime: typeof Schema_Number.Type;
  readonly keyspaceName: KeyspaceName;
  readonly tableName: TableName;
  readonly shards?: ReadonlyArray<Shard>;
  readonly nextToken?: ShardIdToken;
};

export const KeyspacesRow = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    valueCells: Schema_optionalKey(KeyspacesCells),
    staticCells: Schema_optionalKey(KeyspacesCells),
    rowMetadata: Schema_optionalKey(KeyspacesMetadata),
  }).annotate({ identifier: "KeyspacesRow" }),
);

export type KeyspacesRow = {
  readonly valueCells?: KeyspacesCells;
  readonly staticCells?: KeyspacesCells;
  readonly rowMetadata?: KeyspacesMetadata;
};

export const KeyspacesCellValue: Schema_Codec<KeyspacesCellValue> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union(
      [
        Schema_Struct({
          asciiT: Schema_String,
        }).annotate({ title: "asciiT" }),
        Schema_Struct({
          bigintT: Schema_String,
        }).annotate({ title: "bigintT" }),
        Schema_Struct({
          blobT: Schema_String,
        }).annotate({ title: "blobT" }),
        Schema_Struct({
          boolT: Schema_Boolean,
        }).annotate({ title: "boolT" }),
        Schema_Struct({
          counterT: Schema_String,
        }).annotate({ title: "counterT" }),
        Schema_Struct({
          dateT: Schema_String,
        }).annotate({ title: "dateT" }),
        Schema_Struct({
          decimalT: Schema_String,
        }).annotate({ title: "decimalT" }),
        Schema_Struct({
          doubleT: Schema_String,
        }).annotate({ title: "doubleT" }),
        Schema_Struct({
          durationT: Schema_String,
        }).annotate({ title: "durationT" }),
        Schema_Struct({
          floatT: Schema_String,
        }).annotate({ title: "floatT" }),
        Schema_Struct({
          inetT: Schema_String,
        }).annotate({ title: "inetT" }),
        Schema_Struct({
          intT: Schema_String,
        }).annotate({ title: "intT" }),
        Schema_Struct({
          listT: Schema_Array(KeyspacesCell),
        }).annotate({ title: "listT" }),
        Schema_Struct({
          mapT: Schema_Array(KeyspacesCellMapDefinition),
        }).annotate({ title: "mapT" }),
        Schema_Struct({
          setT: Schema_Array(KeyspacesCell),
        }).annotate({ title: "setT" }),
        Schema_Struct({
          smallintT: Schema_String,
        }).annotate({ title: "smallintT" }),
        Schema_Struct({
          textT: Schema_String,
        }).annotate({ title: "textT" }),
        Schema_Struct({
          timeT: Schema_String,
        }).annotate({ title: "timeT" }),
        Schema_Struct({
          timestampT: Schema_String,
        }).annotate({ title: "timestampT" }),
        Schema_Struct({
          timeuuidT: Schema_String,
        }).annotate({ title: "timeuuidT" }),
        Schema_Struct({
          tinyintT: Schema_String,
        }).annotate({ title: "tinyintT" }),
        Schema_Struct({
          tupleT: Schema_Array(KeyspacesCell),
        }).annotate({ title: "tupleT" }),
        Schema_Struct({
          uuidT: Schema_String,
        }).annotate({ title: "uuidT" }),
        Schema_Struct({
          varcharT: Schema_String,
        }).annotate({ title: "varcharT" }),
        Schema_Struct({
          varintT: Schema_String,
        }).annotate({ title: "varintT" }),
        Schema_Struct({
          udtT: KeyspacesUdtMap,
        }).annotate({ title: "udtT" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "KeyspacesCellValue" }),
  );

export type KeyspacesCellValue =
  | {
      readonly asciiT: typeof Schema_String.Type;
    }
  | {
      readonly bigintT: typeof Schema_String.Type;
    }
  | {
      readonly blobT: typeof Schema_String.Type;
    }
  | {
      readonly boolT: typeof Schema_Boolean.Type;
    }
  | {
      readonly counterT: typeof Schema_String.Type;
    }
  | {
      readonly dateT: typeof Schema_String.Type;
    }
  | {
      readonly decimalT: typeof Schema_String.Type;
    }
  | {
      readonly doubleT: typeof Schema_String.Type;
    }
  | {
      readonly durationT: typeof Schema_String.Type;
    }
  | {
      readonly floatT: typeof Schema_String.Type;
    }
  | {
      readonly inetT: typeof Schema_String.Type;
    }
  | {
      readonly intT: typeof Schema_String.Type;
    }
  | {
      readonly listT: ReadonlyArray<KeyspacesCell>;
    }
  | {
      readonly mapT: ReadonlyArray<KeyspacesCellMapDefinition>;
    }
  | {
      readonly setT: ReadonlyArray<KeyspacesCell>;
    }
  | {
      readonly smallintT: typeof Schema_String.Type;
    }
  | {
      readonly textT: typeof Schema_String.Type;
    }
  | {
      readonly timeT: typeof Schema_String.Type;
    }
  | {
      readonly timestampT: typeof Schema_String.Type;
    }
  | {
      readonly timeuuidT: typeof Schema_String.Type;
    }
  | {
      readonly tinyintT: typeof Schema_String.Type;
    }
  | {
      readonly tupleT: ReadonlyArray<KeyspacesCell>;
    }
  | {
      readonly uuidT: typeof Schema_String.Type;
    }
  | {
      readonly varcharT: typeof Schema_String.Type;
    }
  | {
      readonly varintT: typeof Schema_String.Type;
    }
  | {
      readonly udtT: KeyspacesUdtMap;
    };

export const KeyspacesKeysMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, KeyspacesCellValue).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "KeyspacesKeysMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type KeyspacesKeysMap = Readonly<
  Record<typeof Schema_String.Type, KeyspacesCellValue>
>;

export const Record1 = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    eventVersion: Schema_optionalKey(Schema_String),
    createdAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    origin: Schema_optionalKey(OriginType),
    partitionKeys: Schema_optionalKey(KeyspacesKeysMap),
    clusteringKeys: Schema_optionalKey(KeyspacesKeysMap),
    newImage: Schema_optionalKey(KeyspacesRow),
    oldImage: Schema_optionalKey(KeyspacesRow),
    sequenceNumber: Schema_optionalKey(SequenceNumber),
  }).annotate({ identifier: "Record" }),
);

export type Record1 = {
  readonly eventVersion?: typeof Schema_String.Type;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly origin?: OriginType;
  readonly partitionKeys?: KeyspacesKeysMap;
  readonly clusteringKeys?: KeyspacesKeysMap;
  readonly newImage?: KeyspacesRow;
  readonly oldImage?: KeyspacesRow;
  readonly sequenceNumber?: SequenceNumber;
};

export const GetRecordsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    changeRecords: Schema_optionalKey(Schema_Array(Record1)),
    nextShardIterator: Schema_optionalKey(ShardIterator),
    iteratorDescription: Schema_optionalKey(IteratorDescription),
  }),
);

export type GetRecordsOutput = {
  readonly changeRecords?: ReadonlyArray<Record1>;
  readonly nextShardIterator?: ShardIterator;
  readonly iteratorDescription?: IteratorDescription;
};
