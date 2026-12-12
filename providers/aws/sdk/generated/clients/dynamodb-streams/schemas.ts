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
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_.-]+$", "u")),
);

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(Schema_String),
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

export const ShardIterator = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048).annotate({ identifier: "ShardIterator" }),
  ),
);

export type ShardIterator = typeof Schema_String.Type;

export const ShardIteratorType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("TRIM_HORIZON"),
    Schema_Literal("LATEST"),
    Schema_Literal("AT_SEQUENCE_NUMBER"),
    Schema_Literal("AFTER_SEQUENCE_NUMBER"),
    Schema_Literal("AT_TIMESTAMP"),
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
    Schema_isMinCodePoints(21),
    Schema_isMaxCodePoints(40).annotate({ identifier: "SequenceNumber" }),
  ),
);

export type SequenceNumber = typeof Schema_String.Type;

export const TableName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(3),
    Schema_isMaxCodePoints(255),
    schemaPattern.annotate({ identifier: "TableName" }),
  ),
);

export type TableName = typeof Schema_String.Type;

export const ShardFilterType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("CHILD_SHARDS").annotate({ identifier: "ShardFilterType" }),
);

export type ShardFilterType = "CHILD_SHARDS";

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

export const OperationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("INSERT"),
    Schema_Literal("MODIFY"),
    Schema_Literal("REMOVE"),
  ]).annotate({ identifier: "OperationType" }),
);

export type OperationType = "INSERT" | "MODIFY" | "REMOVE";

export const Identity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PrincipalId: Schema_optionalKey(Schema_String),
    Type: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "Identity" }),
);

export type Identity = {
  readonly PrincipalId?: typeof Schema_String.Type;
  readonly Type?: typeof Schema_String.Type;
};

export const KeySchemaAttributeName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(255).annotate({
      identifier: "KeySchemaAttributeName",
    }),
  ),
);

export type KeySchemaAttributeName = typeof Schema_String.Type;

export const KeyType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("HASH"), Schema_Literal("RANGE")]).annotate({
    identifier: "KeyType",
  }),
);

export type KeyType = "HASH" | "RANGE";

export const MapAttributeValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_suspend((): Schema_Codec<AttributeValue> => AttributeValue),
  ).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(65535),
      ),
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
  Schema_Struct({
    ShardIterator: ShardIterator,
    Limit: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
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
  Schema_Struct({
    ShardIterator: Schema_optionalKey(ShardIterator),
  }),
);

export type GetShardIteratorOutput = {
  readonly ShardIterator?: ShardIterator;
};

export const GetShardIteratorInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StreamArn: StreamArn,
    ShardId: ShardId,
    ShardIteratorType: ShardIteratorType,
    SequenceNumber: Schema_optionalKey(SequenceNumber),
    Timestamp: Schema_optionalKey(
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
  Schema_Struct({
    StartingSequenceNumber: Schema_optionalKey(SequenceNumber),
    EndingSequenceNumber: Schema_optionalKey(SequenceNumber),
  }).annotate({ identifier: "SequenceNumberRange" }),
);

export type SequenceNumberRange = {
  readonly StartingSequenceNumber?: SequenceNumber;
  readonly EndingSequenceNumber?: SequenceNumber;
};

export const ListStreamsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TableName: Schema_optionalKey(TableName),
    Limit: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    ExclusiveStartStreamArn: Schema_optionalKey(StreamArn),
  }),
);

export type ListStreamsInput = {
  readonly TableName?: TableName;
  readonly Limit?: typeof Schema_Number.Type;
  readonly ExclusiveStartStreamArn?: StreamArn;
};

export const Stream = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StreamArn: Schema_optionalKey(StreamArn),
    TableName: Schema_optionalKey(TableName),
    StreamLabel: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "Stream" }),
);

export type Stream = {
  readonly StreamArn?: StreamArn;
  readonly TableName?: TableName;
  readonly StreamLabel?: typeof Schema_String.Type;
};

export const ShardFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Type: Schema_optionalKey(ShardFilterType),
    ShardId: Schema_optionalKey(ShardId),
  }).annotate({ identifier: "ShardFilter" }),
);

export type ShardFilter = {
  readonly Type?: ShardFilterType;
  readonly ShardId?: ShardId;
};

export const KeySchemaElement = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AttributeName: KeySchemaAttributeName,
    KeyType: KeyType,
  }).annotate({ identifier: "KeySchemaElement" }),
);

export type KeySchemaElement = {
  readonly AttributeName: KeySchemaAttributeName;
  readonly KeyType: KeyType;
};

export const AttributeValue: Schema_Codec<AttributeValue> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union(
      [
        Schema_Struct({
          S: Schema_String,
        }).annotate({ title: "S" }),
        Schema_Struct({
          N: Schema_String,
        }).annotate({ title: "N" }),
        Schema_Struct({
          B: Schema_String,
        }).annotate({ title: "B" }),
        Schema_Struct({
          SS: Schema_Array(Schema_String),
        }).annotate({ title: "SS" }),
        Schema_Struct({
          NS: Schema_Array(Schema_String),
        }).annotate({ title: "NS" }),
        Schema_Struct({
          BS: Schema_Array(Schema_String),
        }).annotate({ title: "BS" }),
        Schema_Struct({
          M: MapAttributeValue,
        }).annotate({ title: "M" }),
        Schema_Struct({
          L: Schema_Array(
            Schema_suspend((): Schema_Codec<AttributeValue> => AttributeValue),
          ),
        }).annotate({ title: "L" }),
        Schema_Struct({
          NULL: Schema_Boolean,
        }).annotate({ title: "NULL" }),
        Schema_Struct({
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
  Schema_Struct({
    ShardId: Schema_optionalKey(ShardId),
    SequenceNumberRange: Schema_optionalKey(SequenceNumberRange),
    ParentShardId: Schema_optionalKey(ShardId),
  }).annotate({ identifier: "Shard" }),
);

export type Shard = {
  readonly ShardId?: ShardId;
  readonly SequenceNumberRange?: SequenceNumberRange;
  readonly ParentShardId?: ShardId;
};

export const ListStreamsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Streams: Schema_optionalKey(Schema_Array(Stream)),
    LastEvaluatedStreamArn: Schema_optionalKey(StreamArn),
  }),
);

export type ListStreamsOutput = {
  readonly Streams?: ReadonlyArray<Stream>;
  readonly LastEvaluatedStreamArn?: StreamArn;
};

export const DescribeStreamInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StreamArn: StreamArn,
    Limit: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    ExclusiveStartShardId: Schema_optionalKey(ShardId),
    ShardFilter: Schema_optionalKey(ShardFilter),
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
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(65535),
      ),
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
  Schema_Struct({
    StreamArn: Schema_optionalKey(StreamArn),
    StreamLabel: Schema_optionalKey(Schema_String),
    StreamStatus: Schema_optionalKey(StreamStatus),
    StreamViewType: Schema_optionalKey(StreamViewType),
    CreationRequestDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    TableName: Schema_optionalKey(TableName),
    KeySchema: Schema_optionalKey(
      Schema_Array(KeySchemaElement).check(Schema_isMinLength(1)),
    ),
    Shards: Schema_optionalKey(Schema_Array(Shard)),
    LastEvaluatedShardId: Schema_optionalKey(ShardId),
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
  Schema_Struct({
    ApproximateCreationDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Keys: Schema_optionalKey(AttributeMap),
    NewImage: Schema_optionalKey(AttributeMap),
    OldImage: Schema_optionalKey(AttributeMap),
    SequenceNumber: Schema_optionalKey(SequenceNumber),
    SizeBytes: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    StreamViewType: Schema_optionalKey(StreamViewType),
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
  Schema_Struct({
    StreamDescription: Schema_optionalKey(StreamDescription),
  }),
);

export type DescribeStreamOutput = {
  readonly StreamDescription?: StreamDescription;
};

export const Record1 = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    eventID: Schema_optionalKey(Schema_String),
    eventName: Schema_optionalKey(OperationType),
    eventVersion: Schema_optionalKey(Schema_String),
    eventSource: Schema_optionalKey(Schema_String),
    awsRegion: Schema_optionalKey(Schema_String),
    dynamodb: Schema_optionalKey(StreamRecord),
    userIdentity: Schema_optionalKey(Identity),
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
  Schema_Struct({
    Records: Schema_optionalKey(Schema_Array(Record1)),
    NextShardIterator: Schema_optionalKey(ShardIterator),
  }),
);

export type GetRecordsOutput = {
  readonly Records?: ReadonlyArray<Record1>;
  readonly NextShardIterator?: ShardIterator;
};
