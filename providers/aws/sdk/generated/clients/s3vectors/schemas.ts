// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  type Codec as Schema_Codec,
  isFinite as Schema_isFinite,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isLessThanOrEqualTo as Schema_isLessThanOrEqualTo,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMaxLength as Schema_isMaxLength,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  isPropertyNames as Schema_isPropertyNames,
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

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[-a-z0-9]*:s3vectors:[a-z0-9-]+:[0-9]{12}:bucket\\/[a-z0-9][a-z0-9-.]{1,61}[a-z0-9]$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[-a-z0-9]*:s3vectors:[a-z0-9-]+:[0-9]{12}:bucket\\/[a-z0-9][a-z0-9-.]{1,61}[a-z0-9]\\/index\\/[a-z0-9][a-z0-9-.]{1,61}[a-z0-9]$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(arn:aws[-a-z0-9]*:kms:[-a-z0-9]*:[0-9]{12}:key\\/.+)$",
      "u",
    ),
  ),
);

export const CreateIndexResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    indexArn: Schema_String.check(schemaPattern_2),
  }),
);

export type CreateIndexResponseContent = {
  readonly indexArn: typeof Schema_String.Type;
};

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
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
    Schema_Struct({
      vectorBucketArn: Schema_String.check(schemaPattern),
    }),
  );

export type CreateVectorBucketResponseContent = {
  readonly vectorBucketArn: typeof Schema_String.Type;
};

export const DeleteIndexInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    vectorBucketName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(63),
        ),
      ),
    ),
    indexName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(63),
        ),
      ),
    ),
    indexArn: Schema_optionalKey(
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
  Schema_Struct({
    vectorBucketName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(63),
        ),
      ),
    ),
    vectorBucketArn: Schema_optionalKey(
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
  Schema_Struct({
    vectorBucketName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(63),
        ),
      ),
    ),
    indexName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(63),
        ),
      ),
    ),
    indexArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    keys: Schema_Array(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(1024)),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(500)),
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

export const GetVectorBucketPolicyInput = DeleteVectorBucketInput;

export type GetVectorBucketPolicyInput = {
  readonly vectorBucketName?: typeof Schema_String.Type;
  readonly vectorBucketArn?: typeof Schema_String.Type;
};

export const GetVectorBucketPolicyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      policy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetVectorBucketPolicyResponseContent = {
  readonly policy?: typeof Schema_String.Type;
};

export const GetVectorsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    vectorBucketName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(63),
        ),
      ),
    ),
    indexName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(63),
        ),
      ),
    ),
    indexArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    keys: Schema_Array(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(1024)),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(100)),
    returnData: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    returnMetadata: Schema_optionalKey(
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
  Schema_Struct({
    vectorBucketName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(63),
        ),
      ),
    ),
    vectorBucketArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(500).annotate({
            expected: "a value less than or equal to 500",
          }),
        ),
      ),
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(512)),
      ),
    ),
    prefix: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(63)),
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
  Schema_Struct({
    resourceArn: Schema_String.check(Schema_isMaxCodePoints(1011)),
  }),
);

export type ListTagsForResourceInput = {
  readonly resourceArn: typeof Schema_String.Type;
};

export const ListVectorBucketsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(500).annotate({
            expected: "a value less than or equal to 500",
          }),
        ),
      ),
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(512)),
      ),
    ),
    prefix: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(63)),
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
  Schema_Struct({
    vectorBucketName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(63),
        ),
      ),
    ),
    indexName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(63),
        ),
      ),
    ),
    indexArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 500 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    segmentCount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 1 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(16).annotate({
            expected: "a value less than or equal to 16",
          }),
        ),
      ),
    ),
    segmentIndex: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(15).annotate({
            expected: "a value less than or equal to 15",
          }),
        ),
      ),
    ),
    returnData: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    returnMetadata: Schema_optionalKey(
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
  Schema_Struct({
    vectorBucketName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(63),
        ),
      ),
    ),
    vectorBucketArn: Schema_optionalKey(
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
  Schema_Struct({
    resourceArn: Schema_String.check(Schema_isMaxCodePoints(1011)),
    tagKeys: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_3,
      ),
    ),
  }),
);

export type UntagResourceInput = {
  readonly resourceArn: typeof Schema_String.Type;
  readonly tagKeys: ReadonlyArray<typeof Schema_String.Type>;
};

export const DataType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DataType" }),
);

export type DataType = typeof Schema_String.Type;

export const DistanceMetric = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DistanceMetric" }),
);

export type DistanceMetric = typeof Schema_String.Type;

export const MetadataConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nonFilterableMetadataKeys: Schema_Array(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(63)),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
  }).annotate({ identifier: "MetadataConfiguration" }),
);

export type MetadataConfiguration = {
  readonly nonFilterableMetadataKeys: ReadonlyArray<typeof Schema_String.Type>;
};

export const EncryptionConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sseType: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_suspend((): Schema_Codec<SseType> => SseType).annotate({
          default: "AES256",
        }),
      ),
    ),
    kmsKeyArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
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
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
      schemaPattern_3,
    ),
  ).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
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
  Schema_Struct({
    path: Schema_String,
    message: Schema_String,
  }).annotate({ identifier: "ValidationExceptionField" }),
);

export type ValidationExceptionField = {
  readonly path: typeof Schema_String.Type;
  readonly message: typeof Schema_String.Type;
};

export const IndexSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    vectorBucketName: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(63),
    ),
    indexName: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(63),
    ),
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
  Schema_Struct({
    vectorBucketName: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(63),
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
  Schema_Union(
    [
      Schema_Struct({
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

export const QueryOutputVector = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    distance: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
      ),
    ),
    key: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
    ),
    metadata: Schema_optionalKey(
      optionalRestJsonMember(Schema_Json.annotate({ expected: "JSON value" })),
    ),
  }).annotate({ identifier: "QueryOutputVector" }),
);

export type QueryOutputVector = {
  readonly distance?: typeof Schema_Number.Type;
  readonly key: typeof Schema_String.Type;
  readonly metadata?: typeof Schema_Json.Type;
};

export const SseType: Schema_Codec<SseType> = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "SseType" }),
);

export type SseType = typeof Schema_String.Type;

export const CreateIndexInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    vectorBucketName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(63),
        ),
      ),
    ),
    vectorBucketArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    indexName: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(63),
    ),
    dataType: DataType,
    dimension: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(4096).annotate({
        expected: "a value less than or equal to 4096",
      }),
    ),
    distanceMetric: DistanceMetric,
    metadataConfiguration: Schema_optionalKey(
      optionalRestJsonMember(MetadataConfiguration),
    ),
    encryptionConfiguration: Schema_optionalKey(
      optionalRestJsonMember(EncryptionConfiguration),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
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

export const CreateVectorBucketInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    vectorBucketName: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(63),
    ),
    encryptionConfiguration: Schema_optionalKey(
      optionalRestJsonMember(EncryptionConfiguration),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
  }),
);

export type CreateVectorBucketInput = {
  readonly vectorBucketName: typeof Schema_String.Type;
  readonly encryptionConfiguration?: EncryptionConfiguration;
  readonly tags?: TagsMap;
};

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      tags: TagsMap,
    }),
  );

export type ListTagsForResourceResponseContent = {
  readonly tags: TagsMap;
};

export const TagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(Schema_isMaxCodePoints(1011)),
    tags: TagsMap,
  }),
);

export type TagResourceInput = {
  readonly resourceArn: typeof Schema_String.Type;
  readonly tags: TagsMap;
};

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    fieldList: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ValidationExceptionField)),
    ),
  }),
);

export type ValidationException = {
  readonly message: typeof Schema_String.Type;
  readonly fieldList?: ReadonlyArray<ValidationExceptionField>;
};

export const ListIndexesResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(512)),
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
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(512),
          ),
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
    Schema_Struct({
      vectorBucketName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(3),
            Schema_isMaxCodePoints(63),
          ),
        ),
      ),
      vectorBucketArn: Schema_optionalKey(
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
  Schema_Struct({
    vectorBucketName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(63),
        ),
      ),
    ),
    indexName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(63),
        ),
      ),
    ),
    indexArn: Schema_optionalKey(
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

export const Index = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    vectorBucketName: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(63),
    ),
    indexName: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(63),
    ),
    indexArn: Schema_String.check(schemaPattern_2),
    creationTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    dataType: DataType,
    dimension: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(4096).annotate({
        expected: "a value less than or equal to 4096",
      }),
    ),
    distanceMetric: DistanceMetric,
    metadataConfiguration: Schema_optionalKey(
      optionalRestJsonMember(MetadataConfiguration),
    ),
    encryptionConfiguration: Schema_optionalKey(
      optionalRestJsonMember(EncryptionConfiguration),
    ),
    indexMode: Schema_optionalKey(optionalRestJsonMember(IndexMode)),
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

export const VectorBucket = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    vectorBucketName: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(63),
    ),
    vectorBucketArn: Schema_String.check(schemaPattern),
    creationTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    encryptionConfiguration: Schema_optionalKey(
      optionalRestJsonMember(EncryptionConfiguration),
    ),
    defaultIndexMode: Schema_optionalKey(optionalRestJsonMember(IndexMode)),
  }).annotate({ identifier: "VectorBucket" }),
);

export type VectorBucket = {
  readonly vectorBucketName: typeof Schema_String.Type;
  readonly vectorBucketArn: typeof Schema_String.Type;
  readonly creationTime: typeof Schema_Number.Type;
  readonly encryptionConfiguration?: EncryptionConfiguration;
  readonly defaultIndexMode?: IndexMode;
};

export const QueryVectorsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    vectorBucketName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(63),
        ),
      ),
    ),
    indexName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(63),
        ),
      ),
    ),
    indexArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    topK: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
    queryVector: VectorData,
    filter: Schema_optionalKey(
      optionalRestJsonMember(Schema_Json.annotate({ expected: "JSON value" })),
    ),
    queryMode: Schema_optionalKey(optionalRestJsonMember(IndexMode)),
    returnMetadata: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    returnDistance: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
        ),
      ),
    ),
  }),
);

export type QueryVectorsInput = {
  readonly vectorBucketName?: typeof Schema_String.Type;
  readonly indexName?: typeof Schema_String.Type;
  readonly indexArn?: typeof Schema_String.Type;
  readonly topK: typeof Schema_Number.Type;
  readonly queryVector: VectorData;
  readonly filter?: typeof Schema_Json.Type;
  readonly queryMode?: IndexMode;
  readonly returnMetadata?: typeof Schema_Boolean.Type;
  readonly returnDistance?: typeof Schema_Boolean.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const GetOutputVector = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    key: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
    ),
    data: Schema_optionalKey(optionalRestJsonMember(VectorData)),
    metadata: Schema_optionalKey(
      optionalRestJsonMember(Schema_Json.annotate({ expected: "JSON value" })),
    ),
  }).annotate({ identifier: "GetOutputVector" }),
);

export type GetOutputVector = {
  readonly key: typeof Schema_String.Type;
  readonly data?: VectorData;
  readonly metadata?: typeof Schema_Json.Type;
};

export const ListOutputVector = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    key: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
    ),
    data: Schema_optionalKey(optionalRestJsonMember(VectorData)),
    metadata: Schema_optionalKey(
      optionalRestJsonMember(Schema_Json.annotate({ expected: "JSON value" })),
    ),
  }).annotate({ identifier: "ListOutputVector" }),
);

export type ListOutputVector = {
  readonly key: typeof Schema_String.Type;
  readonly data?: VectorData;
  readonly metadata?: typeof Schema_Json.Type;
};

export const PutInputVector = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    key: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
    ),
    data: VectorData,
    metadata: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Json.annotate({ expected: "JSON value", default: {} }),
      ),
    ),
  }).annotate({ identifier: "PutInputVector" }),
);

export type PutInputVector = {
  readonly key: typeof Schema_String.Type;
  readonly data: VectorData;
  readonly metadata?: typeof Schema_Json.Type;
};

export const QueryVectorsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      vectors: Schema_Array(QueryOutputVector),
      distanceMetric: DistanceMetric,
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
          ),
        ),
      ),
    }),
);

export type QueryVectorsResponseContent = {
  readonly vectors: ReadonlyArray<QueryOutputVector>;
  readonly distanceMetric: DistanceMetric;
  readonly nextToken?: typeof Schema_String.Type;
};

export const GetIndexResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    index: Index,
  }),
);

export type GetIndexResponseContent = {
  readonly index: Index;
};

export const GetVectorBucketResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      vectorBucket: VectorBucket,
    }),
);

export type GetVectorBucketResponseContent = {
  readonly vectorBucket: VectorBucket;
};

export const GetVectorsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    vectors: Schema_Array(GetOutputVector),
  }),
);

export type GetVectorsResponseContent = {
  readonly vectors: ReadonlyArray<GetOutputVector>;
};

export const ListVectorsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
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
  Schema_Struct({
    vectorBucketName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(63),
        ),
      ),
    ),
    indexName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(63),
        ),
      ),
    ),
    indexArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    vectors: Schema_Array(PutInputVector).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(500),
    ),
  }),
);

export type PutVectorsInput = {
  readonly vectorBucketName?: typeof Schema_String.Type;
  readonly indexName?: typeof Schema_String.Type;
  readonly indexArn?: typeof Schema_String.Type;
  readonly vectors: ReadonlyArray<PutInputVector>;
};
