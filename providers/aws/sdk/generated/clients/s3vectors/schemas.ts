// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  type Codec,
  isGreaterThanOrEqualTo,
  isLessThanOrEqualTo,
  isMaxCodePoints,
  isMaxLength,
  isMinCodePoints,
  isMinLength,
  isPattern,
  isPropertyNames,
  Json,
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
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[-a-z0-9]*:s3vectors:[a-z0-9-]+:[0-9]{12}:bucket\\/[a-z0-9][a-z0-9-.]{1,61}[a-z0-9]$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[-a-z0-9]*:s3vectors:[a-z0-9-]+:[0-9]{12}:bucket\\/[a-z0-9][a-z0-9-.]{1,61}[a-z0-9]\\/index\\/[a-z0-9][a-z0-9-.]{1,61}[a-z0-9]$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(arn:aws[-a-z0-9]*:kms:[-a-z0-9]*:[0-9]{12}:key\\/.+)$",
      "u",
    ),
  ),
);

export const CreateIndexResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    indexArn: Schema_String.check(schemaPattern_2),
  }),
);

export type CreateIndexResponseContent = {
  readonly indexArn: typeof Schema_String.Type;
};

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
  }),
);

export type ConflictException = {
  readonly message: typeof Schema_String.Type;
};

export const NotFoundException = ConflictException;

export type NotFoundException = {
  readonly message: typeof Schema_String.Type;
};

export const ServiceQuotaExceededException = ConflictException;

export type ServiceQuotaExceededException = {
  readonly message: typeof Schema_String.Type;
};

export const ServiceUnavailableException = ConflictException;

export type ServiceUnavailableException = {
  readonly message: typeof Schema_String.Type;
};

export const AccessDeniedException = ConflictException;

export type AccessDeniedException = {
  readonly message: typeof Schema_String.Type;
};

export const InternalServerException = ConflictException;

export type InternalServerException = {
  readonly message: typeof Schema_String.Type;
};

export const RequestTimeoutException = ConflictException;

export type RequestTimeoutException = {
  readonly message: typeof Schema_String.Type;
};

export const TooManyRequestsException = ConflictException;

export type TooManyRequestsException = {
  readonly message: typeof Schema_String.Type;
};

export const CreateVectorBucketResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      vectorBucketArn: Schema_String.check(schemaPattern),
    }),
  );

export type CreateVectorBucketResponseContent = {
  readonly vectorBucketArn: typeof Schema_String.Type;
};

export const DeleteIndexInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    vectorBucketName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(3), isMaxCodePoints(63)),
      ),
    ),
    indexName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(3), isMaxCodePoints(63)),
      ),
    ),
    indexArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
  }),
);

export type DeleteIndexInput = {
  readonly vectorBucketName?: typeof Schema_String.Type;
  readonly indexName?: typeof Schema_String.Type;
  readonly indexArn?: typeof Schema_String.Type;
};

export const DeleteVectorBucketInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    vectorBucketName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(3), isMaxCodePoints(63)),
      ),
    ),
    vectorBucketArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }),
);

export type DeleteVectorBucketInput = {
  readonly vectorBucketName?: typeof Schema_String.Type;
  readonly vectorBucketArn?: typeof Schema_String.Type;
};

export const DeleteVectorBucketPolicyInput = DeleteVectorBucketInput;

export type DeleteVectorBucketPolicyInput = {
  readonly vectorBucketName?: typeof Schema_String.Type;
  readonly vectorBucketArn?: typeof Schema_String.Type;
};

export const DeleteVectorsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    vectorBucketName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(3), isMaxCodePoints(63)),
      ),
    ),
    indexName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(3), isMaxCodePoints(63)),
      ),
    ),
    indexArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    keys: Schema_Array(
      Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
    ).check(isMinLength(1), isMaxLength(500)),
  }),
);

export type DeleteVectorsInput = {
  readonly vectorBucketName?: typeof Schema_String.Type;
  readonly indexName?: typeof Schema_String.Type;
  readonly indexArn?: typeof Schema_String.Type;
  readonly keys: ReadonlyArray<typeof Schema_String.Type>;
};

export const KmsDisabledException = ConflictException;

export type KmsDisabledException = {
  readonly message: typeof Schema_String.Type;
};

export const KmsInvalidKeyUsageException = ConflictException;

export type KmsInvalidKeyUsageException = {
  readonly message: typeof Schema_String.Type;
};

export const KmsInvalidStateException = ConflictException;

export type KmsInvalidStateException = {
  readonly message: typeof Schema_String.Type;
};

export const KmsNotFoundException = ConflictException;

export type KmsNotFoundException = {
  readonly message: typeof Schema_String.Type;
};

export const GetIndexInput = DeleteIndexInput;

export type GetIndexInput = {
  readonly vectorBucketName?: typeof Schema_String.Type;
  readonly indexName?: typeof Schema_String.Type;
  readonly indexArn?: typeof Schema_String.Type;
};

export const GetVectorBucketInput = DeleteVectorBucketInput;

export type GetVectorBucketInput = {
  readonly vectorBucketName?: typeof Schema_String.Type;
  readonly vectorBucketArn?: typeof Schema_String.Type;
};

export const GetVectorBucketLoggingInput = DeleteVectorBucketInput;

export type GetVectorBucketLoggingInput = {
  readonly vectorBucketName?: typeof Schema_String.Type;
  readonly vectorBucketArn?: typeof Schema_String.Type;
};

export const GetVectorBucketPolicyInput = DeleteVectorBucketInput;

export type GetVectorBucketPolicyInput = {
  readonly vectorBucketName?: typeof Schema_String.Type;
  readonly vectorBucketArn?: typeof Schema_String.Type;
};

export const GetVectorBucketPolicyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      policy: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetVectorBucketPolicyResponseContent = {
  readonly policy?: typeof Schema_String.Type;
};

export const GetVectorsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    vectorBucketName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(3), isMaxCodePoints(63)),
      ),
    ),
    indexName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(3), isMaxCodePoints(63)),
      ),
    ),
    indexArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    keys: Schema_Array(
      Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
    ).check(isMinLength(1), isMaxLength(100)),
    returnData: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    returnMetadata: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }),
);

export type GetVectorsInput = {
  readonly vectorBucketName?: typeof Schema_String.Type;
  readonly indexName?: typeof Schema_String.Type;
  readonly indexArn?: typeof Schema_String.Type;
  readonly keys: ReadonlyArray<typeof Schema_String.Type>;
  readonly returnData?: typeof Schema_Boolean.Type;
  readonly returnMetadata?: typeof Schema_Boolean.Type;
};

export const ListIndexesInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    vectorBucketName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(3), isMaxCodePoints(63)),
      ),
    ),
    vectorBucketArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(500).annotate({
            expected: "a value less than or equal to 500",
          }),
        ),
      ),
    ),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
      ),
    ),
    prefix: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(63)),
      ),
    ),
  }),
);

export type ListIndexesInput = {
  readonly vectorBucketName?: typeof Schema_String.Type;
  readonly vectorBucketArn?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly prefix?: typeof Schema_String.Type;
};

export const ListTagsForResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(isMaxCodePoints(1011)),
  }),
);

export type ListTagsForResourceInput = {
  readonly resourceArn: typeof Schema_String.Type;
};

export const ListVectorBucketsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(500).annotate({
            expected: "a value less than or equal to 500",
          }),
        ),
      ),
    ),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
      ),
    ),
    prefix: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(63)),
      ),
    ),
  }),
);

export type ListVectorBucketsInput = {
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly prefix?: typeof Schema_String.Type;
};

export const ListVectorsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    vectorBucketName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(3), isMaxCodePoints(63)),
      ),
    ),
    indexName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(3), isMaxCodePoints(63)),
      ),
    ),
    indexArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 500 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
    segmentCount: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 1 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(16).annotate({
            expected: "a value less than or equal to 16",
          }),
        ),
      ),
    ),
    segmentIndex: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(15).annotate({
            expected: "a value less than or equal to 15",
          }),
        ),
      ),
    ),
    returnData: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    returnMetadata: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }),
);

export type ListVectorsInput = {
  readonly vectorBucketName?: typeof Schema_String.Type;
  readonly indexName?: typeof Schema_String.Type;
  readonly indexArn?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly segmentCount?: typeof Schema_Number.Type;
  readonly segmentIndex?: typeof Schema_Number.Type;
  readonly returnData?: typeof Schema_Boolean.Type;
  readonly returnMetadata?: typeof Schema_Boolean.Type;
};

export const PutVectorBucketPolicyInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    vectorBucketName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(3), isMaxCodePoints(63)),
      ),
    ),
    vectorBucketArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    policy: Schema_String,
  }),
);

export type PutVectorBucketPolicyInput = {
  readonly vectorBucketName?: typeof Schema_String.Type;
  readonly vectorBucketArn?: typeof Schema_String.Type;
  readonly policy: typeof Schema_String.Type;
};

export const UntagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(isMaxCodePoints(1011)),
    tagKeys: Schema_Array(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_3,
      ),
    ),
  }),
);

export type UntagResourceInput = {
  readonly resourceArn: typeof Schema_String.Type;
  readonly tagKeys: ReadonlyArray<typeof Schema_String.Type>;
};

export const UpdateMetadataConfigurationResponseContent =
  CreateIndexResponseContent;

export type UpdateMetadataConfigurationResponseContent = {
  readonly indexArn: typeof Schema_String.Type;
};

export const DataType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DataType" }),
);

export type DataType = typeof Schema_String.Type;

export const DistanceMetric = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DistanceMetric" }),
);

export type DistanceMetric = typeof Schema_String.Type;

export const EncryptionConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sseType: optionalKey(
      optionalRestJsonMember(
        suspend((): Codec<SseType> => SseType).annotate({ default: "AES256" }),
      ),
    ),
    kmsKeyArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_4,
        ),
      ),
    ),
  }).annotate({ identifier: "EncryptionConfiguration" }),
);

export type EncryptionConfiguration = {
  readonly sseType?: SseType;
  readonly kmsKeyArn?: typeof Schema_String.Type;
};

export const TagsMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(256),
      schemaPattern_3,
    ),
  ).check(
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_3,
      ),
    ).annotate({
      identifier: "TagsMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagsMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const ValidationExceptionField = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    path: Schema_String,
    message: Schema_String,
  }).annotate({ identifier: "ValidationExceptionField" }),
);

export type ValidationExceptionField = {
  readonly path: typeof Schema_String.Type;
  readonly message: typeof Schema_String.Type;
};

export const IndexSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    vectorBucketName: Schema_String.check(
      isMinCodePoints(3),
      isMaxCodePoints(63),
    ),
    indexName: Schema_String.check(isMinCodePoints(3), isMaxCodePoints(63)),
    indexArn: Schema_String.check(schemaPattern_2),
    creationTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "IndexSummary" }),
);

export type IndexSummary = {
  readonly vectorBucketName: typeof Schema_String.Type;
  readonly indexName: typeof Schema_String.Type;
  readonly indexArn: typeof Schema_String.Type;
  readonly creationTime: typeof Schema_Number.Type;
};

export const VectorBucketSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    vectorBucketName: Schema_String.check(
      isMinCodePoints(3),
      isMaxCodePoints(63),
    ),
    vectorBucketArn: Schema_String.check(schemaPattern),
    creationTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "VectorBucketSummary" }),
);

export type VectorBucketSummary = {
  readonly vectorBucketName: typeof Schema_String.Type;
  readonly vectorBucketArn: typeof Schema_String.Type;
  readonly creationTime: typeof Schema_Number.Type;
};

export const IndexMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IndexMode" }),
);

export type IndexMode = typeof Schema_String.Type;

export const VectorData = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        float32: Schema_Array(
          Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
        ),
      }).annotate({ title: "float32" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "VectorData" }),
);

export type VectorData = {
  readonly float32: ReadonlyArray<typeof Schema_Number.Type>;
};

export const QueryText = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    text: Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
    metadataKey: Schema_String.check(isMinLength(1), isMaxCodePoints(63)),
  }).annotate({ identifier: "QueryText", format: "password" }),
);

export type QueryText = {
  readonly text: typeof Schema_String.Type;
  readonly metadataKey: typeof Schema_String.Type;
};

export const SseType: Codec<SseType> = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SseType" }),
);

export type SseType = typeof Schema_String.Type;

export const TextSearchConfigurationKey = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    metadataKey: Schema_String.check(isMinLength(1), isMaxCodePoints(63)),
  }).annotate({ identifier: "TextSearchConfigurationKey" }),
);

export type TextSearchConfigurationKey = {
  readonly metadataKey: typeof Schema_String.Type;
};

export const LanguageCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LanguageCode" }),
);

export type LanguageCode = typeof Schema_String.Type;

export const AnalyzerStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AnalyzerStatus" }),
);

export type AnalyzerStatus = typeof Schema_String.Type;

export const Bm25Score = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    metadataKey: Schema_String.check(isMinLength(1), isMaxCodePoints(63)),
    score: Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
  }).annotate({ identifier: "Bm25Score" }),
);

export type Bm25Score = {
  readonly metadataKey: typeof Schema_String.Type;
  readonly score: typeof Schema_Number.Type;
};

export const PartitionDateSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PartitionDateSource" }),
);

export type PartitionDateSource = typeof Schema_String.Type;

export const CreateVectorBucketInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    vectorBucketName: Schema_String.check(
      isMinCodePoints(3),
      isMaxCodePoints(63),
    ),
    encryptionConfiguration: optionalKey(
      optionalRestJsonMember(EncryptionConfiguration),
    ),
    tags: optionalKey(optionalRestJsonMember(TagsMap)),
  }),
);

export type CreateVectorBucketInput = {
  readonly vectorBucketName: typeof Schema_String.Type;
  readonly encryptionConfiguration?: EncryptionConfiguration;
  readonly tags?: TagsMap;
};

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      tags: TagsMap,
    }),
  );

export type ListTagsForResourceResponseContent = {
  readonly tags: TagsMap;
};

export const TagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(isMaxCodePoints(1011)),
    tags: TagsMap,
  }),
);

export type TagResourceInput = {
  readonly resourceArn: typeof Schema_String.Type;
  readonly tags: TagsMap;
};

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
    fieldList: optionalKey(
      optionalRestJsonMember(Schema_Array(ValidationExceptionField)),
    ),
  }),
);

export type ValidationException = {
  readonly message: typeof Schema_String.Type;
  readonly fieldList?: ReadonlyArray<ValidationExceptionField>;
};

export const ListIndexesResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
      ),
    ),
    indexes: Schema_Array(IndexSummary),
  }),
);

export type ListIndexesResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly indexes: ReadonlyArray<IndexSummary>;
};

export const ListVectorBucketsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
        ),
      ),
      vectorBuckets: Schema_Array(VectorBucketSummary),
    }),
  );

export type ListVectorBucketsResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly vectorBuckets: ReadonlyArray<VectorBucketSummary>;
};

export const PutVectorBucketDefaultIndexModeInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      vectorBucketName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(3), isMaxCodePoints(63)),
        ),
      ),
      vectorBucketArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      defaultIndexMode: IndexMode,
    }),
  );

export type PutVectorBucketDefaultIndexModeInput = {
  readonly vectorBucketName?: typeof Schema_String.Type;
  readonly vectorBucketArn?: typeof Schema_String.Type;
  readonly defaultIndexMode: IndexMode;
};

export const UpdateIndexModeInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    vectorBucketName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(3), isMaxCodePoints(63)),
      ),
    ),
    indexName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(3), isMaxCodePoints(63)),
      ),
    ),
    indexArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    indexMode: IndexMode,
  }),
);

export type UpdateIndexModeInput = {
  readonly vectorBucketName?: typeof Schema_String.Type;
  readonly indexName?: typeof Schema_String.Type;
  readonly indexArn?: typeof Schema_String.Type;
  readonly indexMode: IndexMode;
};

export const VectorBucket = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    vectorBucketName: Schema_String.check(
      isMinCodePoints(3),
      isMaxCodePoints(63),
    ),
    vectorBucketArn: Schema_String.check(schemaPattern),
    creationTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    encryptionConfiguration: optionalKey(
      optionalRestJsonMember(EncryptionConfiguration),
    ),
    defaultIndexMode: optionalKey(optionalRestJsonMember(IndexMode)),
  }).annotate({ identifier: "VectorBucket" }),
);

export type VectorBucket = {
  readonly vectorBucketName: typeof Schema_String.Type;
  readonly vectorBucketArn: typeof Schema_String.Type;
  readonly creationTime: typeof Schema_Number.Type;
  readonly encryptionConfiguration?: EncryptionConfiguration;
  readonly defaultIndexMode?: IndexMode;
};

export const GetOutputVector = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    key: Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
    data: optionalKey(optionalRestJsonMember(VectorData)),
    metadata: optionalKey(
      optionalRestJsonMember(Json.annotate({ expected: "JSON value" })),
    ),
  }).annotate({ identifier: "GetOutputVector" }),
);

export type GetOutputVector = {
  readonly key: typeof Schema_String.Type;
  readonly data?: VectorData;
  readonly metadata?: typeof Json.Type;
};

export const ListOutputVector = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    key: Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
    data: optionalKey(optionalRestJsonMember(VectorData)),
    metadata: optionalKey(
      optionalRestJsonMember(Json.annotate({ expected: "JSON value" })),
    ),
  }).annotate({ identifier: "ListOutputVector" }),
);

export type ListOutputVector = {
  readonly key: typeof Schema_String.Type;
  readonly data?: VectorData;
  readonly metadata?: typeof Json.Type;
};

export const PutInputVector = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    key: Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
    data: VectorData,
    metadata: optionalKey(
      optionalRestJsonMember(
        Json.annotate({ expected: "JSON value", default: {} }),
      ),
    ),
  }).annotate({ identifier: "PutInputVector" }),
);

export type PutInputVector = {
  readonly key: typeof Schema_String.Type;
  readonly data: VectorData;
  readonly metadata?: typeof Json.Type;
};

export const QueryVectorsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    vectorBucketName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(3), isMaxCodePoints(63)),
      ),
    ),
    indexName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(3), isMaxCodePoints(63)),
      ),
    ),
    indexArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    topK: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
    queryVector: optionalKey(optionalRestJsonMember(VectorData)),
    filter: optionalKey(
      optionalRestJsonMember(Json.annotate({ expected: "JSON value" })),
    ),
    queryMode: optionalKey(optionalRestJsonMember(IndexMode)),
    returnMetadata: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    returnDistance: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    queryTexts: optionalKey(
      optionalRestJsonMember(
        Schema_Array(QueryText).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    returnScores: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
      ),
    ),
  }),
);

export type QueryVectorsInput = {
  readonly vectorBucketName?: typeof Schema_String.Type;
  readonly indexName?: typeof Schema_String.Type;
  readonly indexArn?: typeof Schema_String.Type;
  readonly topK: typeof Schema_Number.Type;
  readonly queryVector?: VectorData;
  readonly filter?: typeof Json.Type;
  readonly queryMode?: IndexMode;
  readonly returnMetadata?: typeof Schema_Boolean.Type;
  readonly returnDistance?: typeof Schema_Boolean.Type;
  readonly queryTexts?: ReadonlyArray<QueryText>;
  readonly returnScores?: typeof Schema_Boolean.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const MetadataConfigurationDelete = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      textSearchConfigurations: optionalKey(
        optionalRestJsonMember(
          Schema_Array(TextSearchConfigurationKey).check(
            isMinLength(1),
            isMaxLength(10),
          ),
        ),
      ),
    }).annotate({ identifier: "MetadataConfigurationDelete" }),
);

export type MetadataConfigurationDelete = {
  readonly textSearchConfigurations?: ReadonlyArray<TextSearchConfigurationKey>;
};

export const TextSearchConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    metadataKey: Schema_String.check(isMinLength(1), isMaxCodePoints(63)),
    language: optionalKey(optionalRestJsonMember(LanguageCode)),
    status: optionalKey(optionalRestJsonMember(AnalyzerStatus)),
  }).annotate({ identifier: "TextSearchConfiguration" }),
);

export type TextSearchConfiguration = {
  readonly metadataKey: typeof Schema_String.Type;
  readonly language?: LanguageCode;
  readonly status?: AnalyzerStatus;
};

export const QueryScores = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    fused: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
      ),
    ),
    bm25Scores: optionalKey(optionalRestJsonMember(Schema_Array(Bm25Score))),
    vectorDistance: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "QueryScores" }),
);

export type QueryScores = {
  readonly fused?: typeof Schema_Number.Type;
  readonly bm25Scores?: ReadonlyArray<Bm25Score>;
  readonly vectorDistance?: typeof Schema_Number.Type;
};

export const PartitionedPrefix = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    partitionDateSource: PartitionDateSource,
  }).annotate({ identifier: "PartitionedPrefix" }),
);

export type PartitionedPrefix = {
  readonly partitionDateSource: PartitionDateSource;
};

export const GetVectorBucketResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      vectorBucket: VectorBucket,
    }),
);

export type GetVectorBucketResponseContent = {
  readonly vectorBucket: VectorBucket;
};

export const GetVectorsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    vectors: Schema_Array(GetOutputVector),
  }),
);

export type GetVectorsResponseContent = {
  readonly vectors: ReadonlyArray<GetOutputVector>;
};

export const ListVectorsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
    vectors: Schema_Array(ListOutputVector),
  }),
);

export type ListVectorsResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly vectors: ReadonlyArray<ListOutputVector>;
};

export const PutVectorsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    vectorBucketName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(3), isMaxCodePoints(63)),
      ),
    ),
    indexName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(3), isMaxCodePoints(63)),
      ),
    ),
    indexArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    vectors: Schema_Array(PutInputVector).check(
      isMinLength(1),
      isMaxLength(500),
    ),
  }),
);

export type PutVectorsInput = {
  readonly vectorBucketName?: typeof Schema_String.Type;
  readonly indexName?: typeof Schema_String.Type;
  readonly indexArn?: typeof Schema_String.Type;
  readonly vectors: ReadonlyArray<PutInputVector>;
};

export const MetadataConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    nonFilterableMetadataKeys: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(isMinLength(1), isMaxCodePoints(63)))
          .annotate({ default: [] })
          .check(isMinLength(0), isMaxLength(10)),
      ),
    ),
    textSearchConfigurations: optionalKey(
      optionalRestJsonMember(
        Schema_Array(TextSearchConfiguration)
          .annotate({ default: [] })
          .check(isMinLength(0), isMaxLength(10)),
      ),
    ),
  }).annotate({ identifier: "MetadataConfiguration" }),
);

export type MetadataConfiguration = {
  readonly nonFilterableMetadataKeys?: ReadonlyArray<typeof Schema_String.Type>;
  readonly textSearchConfigurations?: ReadonlyArray<TextSearchConfiguration>;
};

export const MetadataConfigurationAdd = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    textSearchConfigurations: optionalKey(
      optionalRestJsonMember(
        Schema_Array(TextSearchConfiguration).check(
          isMinLength(0),
          isMaxLength(10),
        ),
      ),
    ),
  }).annotate({ identifier: "MetadataConfigurationAdd" }),
);

export type MetadataConfigurationAdd = {
  readonly textSearchConfigurations?: ReadonlyArray<TextSearchConfiguration>;
};

export const QueryOutputVector = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    distance: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
      ),
    ),
    scores: optionalKey(optionalRestJsonMember(QueryScores)),
    key: Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
    metadata: optionalKey(
      optionalRestJsonMember(Json.annotate({ expected: "JSON value" })),
    ),
  }).annotate({ identifier: "QueryOutputVector" }),
);

export type QueryOutputVector = {
  readonly distance?: typeof Schema_Number.Type;
  readonly scores?: QueryScores;
  readonly key: typeof Schema_String.Type;
  readonly metadata?: typeof Json.Type;
};

export const TargetObjectKeyFormat = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    partitionedPrefix: PartitionedPrefix,
  }).annotate({ identifier: "TargetObjectKeyFormat" }),
);

export type TargetObjectKeyFormat = {
  readonly partitionedPrefix: PartitionedPrefix;
};

export const CreateIndexInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    vectorBucketName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(3), isMaxCodePoints(63)),
      ),
    ),
    vectorBucketArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    indexName: Schema_String.check(isMinCodePoints(3), isMaxCodePoints(63)),
    dataType: DataType,
    dimension: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      isLessThanOrEqualTo(4096).annotate({
        expected: "a value less than or equal to 4096",
      }),
    ),
    distanceMetric: DistanceMetric,
    metadataConfiguration: optionalKey(
      optionalRestJsonMember(MetadataConfiguration),
    ),
    encryptionConfiguration: optionalKey(
      optionalRestJsonMember(EncryptionConfiguration),
    ),
    tags: optionalKey(optionalRestJsonMember(TagsMap)),
  }),
);

export type CreateIndexInput = {
  readonly vectorBucketName?: typeof Schema_String.Type;
  readonly vectorBucketArn?: typeof Schema_String.Type;
  readonly indexName: typeof Schema_String.Type;
  readonly dataType: DataType;
  readonly dimension: typeof Schema_Number.Type;
  readonly distanceMetric: DistanceMetric;
  readonly metadataConfiguration?: MetadataConfiguration;
  readonly encryptionConfiguration?: EncryptionConfiguration;
  readonly tags?: TagsMap;
};

export const Index = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    vectorBucketName: Schema_String.check(
      isMinCodePoints(3),
      isMaxCodePoints(63),
    ),
    indexName: Schema_String.check(isMinCodePoints(3), isMaxCodePoints(63)),
    indexArn: Schema_String.check(schemaPattern_2),
    creationTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    dataType: DataType,
    dimension: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      isLessThanOrEqualTo(4096).annotate({
        expected: "a value less than or equal to 4096",
      }),
    ),
    distanceMetric: DistanceMetric,
    metadataConfiguration: optionalKey(
      optionalRestJsonMember(MetadataConfiguration),
    ),
    encryptionConfiguration: optionalKey(
      optionalRestJsonMember(EncryptionConfiguration),
    ),
    indexMode: optionalKey(optionalRestJsonMember(IndexMode)),
  }).annotate({ identifier: "Index" }),
);

export type Index = {
  readonly vectorBucketName: typeof Schema_String.Type;
  readonly indexName: typeof Schema_String.Type;
  readonly indexArn: typeof Schema_String.Type;
  readonly creationTime: typeof Schema_Number.Type;
  readonly dataType: DataType;
  readonly dimension: typeof Schema_Number.Type;
  readonly distanceMetric: DistanceMetric;
  readonly metadataConfiguration?: MetadataConfiguration;
  readonly encryptionConfiguration?: EncryptionConfiguration;
  readonly indexMode?: IndexMode;
};

export const UpdateMetadataConfigurationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      vectorBucketName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(3), isMaxCodePoints(63)),
        ),
      ),
      indexName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(3), isMaxCodePoints(63)),
        ),
      ),
      indexArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
      ),
      add: optionalKey(optionalRestJsonMember(MetadataConfigurationAdd)),
      delete: optionalKey(optionalRestJsonMember(MetadataConfigurationDelete)),
    }),
  );

export type UpdateMetadataConfigurationInput = {
  readonly vectorBucketName?: typeof Schema_String.Type;
  readonly indexName?: typeof Schema_String.Type;
  readonly indexArn?: typeof Schema_String.Type;
  readonly add?: MetadataConfigurationAdd;
  readonly delete?: MetadataConfigurationDelete;
};

export const QueryVectorsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      vectors: Schema_Array(QueryOutputVector),
      distanceMetric: DistanceMetric,
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
        ),
      ),
    }),
);

export type QueryVectorsResponseContent = {
  readonly vectors: ReadonlyArray<QueryOutputVector>;
  readonly distanceMetric: DistanceMetric;
  readonly nextToken?: typeof Schema_String.Type;
};

export const LoggingEnabled = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    targetBucket: Schema_String.check(isMinCodePoints(3), isMaxCodePoints(63)),
    targetPrefix: Schema_String,
    targetObjectKeyFormat: TargetObjectKeyFormat,
  }).annotate({ identifier: "LoggingEnabled" }),
);

export type LoggingEnabled = {
  readonly targetBucket: typeof Schema_String.Type;
  readonly targetPrefix: typeof Schema_String.Type;
  readonly targetObjectKeyFormat: TargetObjectKeyFormat;
};

export const GetIndexResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    index: Index,
  }),
);

export type GetIndexResponseContent = {
  readonly index: Index;
};

export const VectorBucketLoggingStatus = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    loggingEnabled: optionalKey(optionalRestJsonMember(LoggingEnabled)),
  }).annotate({ identifier: "VectorBucketLoggingStatus" }),
);

export type VectorBucketLoggingStatus = {
  readonly loggingEnabled?: LoggingEnabled;
};

export const GetVectorBucketLoggingResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      vectorBucketLoggingStatus: VectorBucketLoggingStatus,
    }),
  );

export type GetVectorBucketLoggingResponseContent = {
  readonly vectorBucketLoggingStatus: VectorBucketLoggingStatus;
};

export const PutVectorBucketLoggingInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      vectorBucketName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(3), isMaxCodePoints(63)),
        ),
      ),
      vectorBucketArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      vectorBucketLoggingStatus: VectorBucketLoggingStatus,
    }),
);

export type PutVectorBucketLoggingInput = {
  readonly vectorBucketName?: typeof Schema_String.Type;
  readonly vectorBucketArn?: typeof Schema_String.Type;
  readonly vectorBucketLoggingStatus: VectorBucketLoggingStatus;
};
