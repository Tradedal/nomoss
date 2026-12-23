// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import {
  type Codec,
  isGreaterThanOrEqualTo,
  isInt,
  isMaxCodePoints,
  isMinCodePoints,
  isMinLength,
  isPattern,
  isPropertyNames,
  Literal,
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
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9_.-]+$", "u")),
);

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: optionalKey(Schema_String),
  }),
);

export type ResourceNotFoundException = {
  readonly message?: typeof Schema_String.Type;
};

export const InternalServerError = ResourceNotFoundException;

export type InternalServerError = {
  readonly message?: typeof Schema_String.Type;
};

export const ExpiredIteratorException = ResourceNotFoundException;

export type ExpiredIteratorException = {
  readonly message?: typeof Schema_String.Type;
};

export const LimitExceededException = ResourceNotFoundException;

export type LimitExceededException = {
  readonly message?: typeof Schema_String.Type;
};

export const TrimmedDataAccessException = ResourceNotFoundException;

export type TrimmedDataAccessException = {
  readonly message?: typeof Schema_String.Type;
};

export const StreamArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(37),
    isMaxCodePoints(1024).annotate({ identifier: "StreamArn" }),
  ),
);

export type StreamArn = typeof Schema_String.Type;

export const ShardId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(28),
    isMaxCodePoints(65).annotate({ identifier: "ShardId" }),
  ),
);

export type ShardId = typeof Schema_String.Type;

export const ShardIterator = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2048).annotate({ identifier: "ShardIterator" }),
  ),
);

export type ShardIterator = typeof Schema_String.Type;

export const ShardIteratorType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("TRIM_HORIZON"),
    Literal("LATEST"),
    Literal("AT_SEQUENCE_NUMBER"),
    Literal("AFTER_SEQUENCE_NUMBER"),
    Literal("AT_TIMESTAMP"),
  ]).annotate({ identifier: "ShardIteratorType" }),
);

export type ShardIteratorType =
  | "TRIM_HORIZON"
  | "LATEST"
  | "AT_SEQUENCE_NUMBER"
  | "AFTER_SEQUENCE_NUMBER"
  | "AT_TIMESTAMP";

export const SequenceNumber = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(21),
    isMaxCodePoints(40).annotate({ identifier: "SequenceNumber" }),
  ),
);

export type SequenceNumber = typeof Schema_String.Type;

export const TableName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(3),
    isMaxCodePoints(255),
    schemaPattern.annotate({ identifier: "TableName" }),
  ),
);

export type TableName = typeof Schema_String.Type;

export const ShardFilterType = /* @__PURE__ */ initializeSchema(() =>
  Literal("CHILD_SHARDS").annotate({ identifier: "ShardFilterType" }),
);

export type ShardFilterType = "CHILD_SHARDS";

export const StreamStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ENABLING"),
    Literal("ENABLED"),
    Literal("DISABLING"),
    Literal("DISABLED"),
  ]).annotate({ identifier: "StreamStatus" }),
);

export type StreamStatus = "ENABLING" | "ENABLED" | "DISABLING" | "DISABLED";

export const StreamViewType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("NEW_IMAGE"),
    Literal("OLD_IMAGE"),
    Literal("NEW_AND_OLD_IMAGES"),
    Literal("KEYS_ONLY"),
  ]).annotate({ identifier: "StreamViewType" }),
);

export type StreamViewType =
  | "NEW_IMAGE"
  | "OLD_IMAGE"
  | "NEW_AND_OLD_IMAGES"
  | "KEYS_ONLY";

export const OperationType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("INSERT"), Literal("MODIFY"), Literal("REMOVE")]).annotate({
    identifier: "OperationType",
  }),
);

export type OperationType = "INSERT" | "MODIFY" | "REMOVE";

export const Identity = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PrincipalId: optionalKey(Schema_String),
    Type: optionalKey(Schema_String),
  }).annotate({ identifier: "Identity" }),
);

export type Identity = {
  readonly PrincipalId?: typeof Schema_String.Type;
  readonly Type?: typeof Schema_String.Type;
};

export const KeySchemaAttributeName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255).annotate({ identifier: "KeySchemaAttributeName" }),
  ),
);

export type KeySchemaAttributeName = typeof Schema_String.Type;

export const KeyType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("HASH"), Literal("RANGE")]).annotate({
    identifier: "KeyType",
  }),
);

export type KeyType = "HASH" | "RANGE";

export const MapAttributeValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    suspend((): Codec<AttributeValue> => AttributeValue),
  ).check(
    isPropertyNames(
      Schema_String.check(isMinCodePoints(0), isMaxCodePoints(65535)),
    ).annotate({
      identifier: "MapAttributeValue",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type MapAttributeValue = Readonly<
  Record<typeof Schema_String.Type, AttributeValue>
>;

export const GetRecordsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ShardIterator: ShardIterator,
    Limit: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
  }),
);

export type GetRecordsInput = {
  readonly ShardIterator: ShardIterator;
  readonly Limit?: typeof Schema_Number.Type;
};

export const GetShardIteratorOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ShardIterator: optionalKey(ShardIterator),
  }),
);

export type GetShardIteratorOutput = {
  readonly ShardIterator?: ShardIterator;
};

export const GetShardIteratorInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StreamArn: StreamArn,
    ShardId: ShardId,
    ShardIteratorType: ShardIteratorType,
    SequenceNumber: optionalKey(SequenceNumber),
    Timestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }),
);

export type GetShardIteratorInput = {
  readonly StreamArn: StreamArn;
  readonly ShardId: ShardId;
  readonly ShardIteratorType: ShardIteratorType;
  readonly SequenceNumber?: SequenceNumber;
  readonly Timestamp?: typeof Schema_Number.Type;
};

export const SequenceNumberRange = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StartingSequenceNumber: optionalKey(SequenceNumber),
    EndingSequenceNumber: optionalKey(SequenceNumber),
  }).annotate({ identifier: "SequenceNumberRange" }),
);

export type SequenceNumberRange = {
  readonly StartingSequenceNumber?: SequenceNumber;
  readonly EndingSequenceNumber?: SequenceNumber;
};

export const ListStreamsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TableName: optionalKey(TableName),
    Limit: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    ExclusiveStartStreamArn: optionalKey(StreamArn),
  }),
);

export type ListStreamsInput = {
  readonly TableName?: TableName;
  readonly Limit?: typeof Schema_Number.Type;
  readonly ExclusiveStartStreamArn?: StreamArn;
};

export const Stream = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StreamArn: optionalKey(StreamArn),
    TableName: optionalKey(TableName),
    StreamLabel: optionalKey(Schema_String),
  }).annotate({ identifier: "Stream" }),
);

export type Stream = {
  readonly StreamArn?: StreamArn;
  readonly TableName?: TableName;
  readonly StreamLabel?: typeof Schema_String.Type;
};

export const ShardFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Type: optionalKey(ShardFilterType),
    ShardId: optionalKey(ShardId),
  }).annotate({ identifier: "ShardFilter" }),
);

export type ShardFilter = {
  readonly Type?: ShardFilterType;
  readonly ShardId?: ShardId;
};

export const KeySchemaElement = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AttributeName: KeySchemaAttributeName,
    KeyType: KeyType,
  }).annotate({ identifier: "KeySchemaElement" }),
);

export type KeySchemaElement = {
  readonly AttributeName: KeySchemaAttributeName;
  readonly KeyType: KeyType;
};

export const AttributeValue: Codec<AttributeValue> =
  /* @__PURE__ */ initializeSchema(() =>
    Union(
      [
        Struct({
          S: Schema_String,
        }).annotate({ title: "S" }),
        Struct({
          N: Schema_String,
        }).annotate({ title: "N" }),
        Struct({
          B: Schema_String,
        }).annotate({ title: "B" }),
        Struct({
          SS: Schema_Array(Schema_String),
        }).annotate({ title: "SS" }),
        Struct({
          NS: Schema_Array(Schema_String),
        }).annotate({ title: "NS" }),
        Struct({
          BS: Schema_Array(Schema_String),
        }).annotate({ title: "BS" }),
        Struct({
          M: MapAttributeValue,
        }).annotate({ title: "M" }),
        Struct({
          L: Schema_Array(suspend((): Codec<AttributeValue> => AttributeValue)),
        }).annotate({ title: "L" }),
        Struct({
          NULL: Schema_Boolean,
        }).annotate({ title: "NULL" }),
        Struct({
          BOOL: Schema_Boolean,
        }).annotate({ title: "BOOL" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "AttributeValue" }),
  );

export type AttributeValue =
  | {
      readonly S: typeof Schema_String.Type;
    }
  | {
      readonly N: typeof Schema_String.Type;
    }
  | {
      readonly B: typeof Schema_String.Type;
    }
  | {
      readonly SS: ReadonlyArray<typeof Schema_String.Type>;
    }
  | {
      readonly NS: ReadonlyArray<typeof Schema_String.Type>;
    }
  | {
      readonly BS: ReadonlyArray<typeof Schema_String.Type>;
    }
  | {
      readonly M: MapAttributeValue;
    }
  | {
      readonly L: ReadonlyArray<AttributeValue>;
    }
  | {
      readonly NULL: typeof Schema_Boolean.Type;
    }
  | {
      readonly BOOL: typeof Schema_Boolean.Type;
    };

export const Shard = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ShardId: optionalKey(ShardId),
    SequenceNumberRange: optionalKey(SequenceNumberRange),
    ParentShardId: optionalKey(ShardId),
  }).annotate({ identifier: "Shard" }),
);

export type Shard = {
  readonly ShardId?: ShardId;
  readonly SequenceNumberRange?: SequenceNumberRange;
  readonly ParentShardId?: ShardId;
};

export const ListStreamsOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Streams: optionalKey(Schema_Array(Stream)),
    LastEvaluatedStreamArn: optionalKey(StreamArn),
  }),
);

export type ListStreamsOutput = {
  readonly Streams?: ReadonlyArray<Stream>;
  readonly LastEvaluatedStreamArn?: StreamArn;
};

export const DescribeStreamInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StreamArn: StreamArn,
    Limit: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    ExclusiveStartShardId: optionalKey(ShardId),
    ShardFilter: optionalKey(ShardFilter),
  }),
);

export type DescribeStreamInput = {
  readonly StreamArn: StreamArn;
  readonly Limit?: typeof Schema_Number.Type;
  readonly ExclusiveStartShardId?: ShardId;
  readonly ShardFilter?: ShardFilter;
};

export const AttributeMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, AttributeValue).check(
    isPropertyNames(
      Schema_String.check(isMinCodePoints(0), isMaxCodePoints(65535)),
    ).annotate({
      identifier: "AttributeMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type AttributeMap = Readonly<
  Record<typeof Schema_String.Type, AttributeValue>
>;

export const StreamDescription = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StreamArn: optionalKey(StreamArn),
    StreamLabel: optionalKey(Schema_String),
    StreamStatus: optionalKey(StreamStatus),
    StreamViewType: optionalKey(StreamViewType),
    CreationRequestDateTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    TableName: optionalKey(TableName),
    KeySchema: optionalKey(
      Schema_Array(KeySchemaElement).check(isMinLength(1)),
    ),
    Shards: optionalKey(Schema_Array(Shard)),
    LastEvaluatedShardId: optionalKey(ShardId),
  }).annotate({ identifier: "StreamDescription" }),
);

export type StreamDescription = {
  readonly StreamArn?: StreamArn;
  readonly StreamLabel?: typeof Schema_String.Type;
  readonly StreamStatus?: StreamStatus;
  readonly StreamViewType?: StreamViewType;
  readonly CreationRequestDateTime?: typeof Schema_Number.Type;
  readonly TableName?: TableName;
  readonly KeySchema?: ReadonlyArray<KeySchemaElement>;
  readonly Shards?: ReadonlyArray<Shard>;
  readonly LastEvaluatedShardId?: ShardId;
};

export const StreamRecord = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ApproximateCreationDateTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Keys: optionalKey(AttributeMap),
    NewImage: optionalKey(AttributeMap),
    OldImage: optionalKey(AttributeMap),
    SequenceNumber: optionalKey(SequenceNumber),
    SizeBytes: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    StreamViewType: optionalKey(StreamViewType),
  }).annotate({ identifier: "StreamRecord" }),
);

export type StreamRecord = {
  readonly ApproximateCreationDateTime?: typeof Schema_Number.Type;
  readonly Keys?: AttributeMap;
  readonly NewImage?: AttributeMap;
  readonly OldImage?: AttributeMap;
  readonly SequenceNumber?: SequenceNumber;
  readonly SizeBytes?: typeof Schema_Number.Type;
  readonly StreamViewType?: StreamViewType;
};

export const DescribeStreamOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StreamDescription: optionalKey(StreamDescription),
  }),
);

export type DescribeStreamOutput = {
  readonly StreamDescription?: StreamDescription;
};

export const Record1 = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    eventID: optionalKey(Schema_String),
    eventName: optionalKey(OperationType),
    eventVersion: optionalKey(Schema_String),
    eventSource: optionalKey(Schema_String),
    awsRegion: optionalKey(Schema_String),
    dynamodb: optionalKey(StreamRecord),
    userIdentity: optionalKey(Identity),
  }).annotate({ identifier: "Record" }),
);

export type Record1 = {
  readonly eventID?: typeof Schema_String.Type;
  readonly eventName?: OperationType;
  readonly eventVersion?: typeof Schema_String.Type;
  readonly eventSource?: typeof Schema_String.Type;
  readonly awsRegion?: typeof Schema_String.Type;
  readonly dynamodb?: StreamRecord;
  readonly userIdentity?: Identity;
};

export const GetRecordsOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Records: optionalKey(Schema_Array(Record1)),
    NextShardIterator: optionalKey(ShardIterator),
  }),
);

export type GetRecordsOutput = {
  readonly Records?: ReadonlyArray<Record1>;
  readonly NextShardIterator?: ShardIterator;
};
